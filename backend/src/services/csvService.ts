import { parse } from 'csv-parse/sync';
import { DynamicData } from '../db';
import { getTableName } from '../db/dynamicSchema';

export const importCSV = async (
  csvContent: string,
  tableName: string,
  userId: string,
  configId: string,
  mapping?: Record<string, string>
) => {
  try {
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    }) as Record<string, any>[];

    if (records.length === 0) {
      throw new Error('No data found in CSV');
    }

    const insertedRecords = [];

    for (const record of records) {
      const mappedRecord: Record<string, any> = mapping
        ? Object.entries(mapping).reduce((acc, [csvCol, dbCol]) => {
            acc[dbCol] = record[csvCol];
            return acc;
          }, {} as Record<string, any>)
        : record;

      try {
        const doc = await DynamicData.create({
          userId,
          configId,
          tableName,
          data: mappedRecord
        });
        insertedRecords.push({ id: doc._id.toString(), ...doc.data });
      } catch (error) {
        console.error('Error inserting record:', error);
        // Continue with next record
      }
    }

    return {
      total: records.length,
      inserted: insertedRecords.length,
      failed: records.length - insertedRecords.length,
      records: insertedRecords,
    };
  } catch (error) {
    console.error('CSV import error:', error);
    throw error;
  }
};

export const exportCSV = async (tableName: string, userId: string, configId: string) => {
  try {
    const records = await DynamicData.find({ userId, configId, tableName }).lean();

    if (records.length === 0) {
      return '';
    }

    // Get all unique keys from all records
    const allKeys = new Set<string>();
    records.forEach(r => Object.keys(r.data).forEach(k => allKeys.add(k)));
    const headers = Array.from(allKeys);

    const headerRow = headers.join(',');
    const rows = records.map((record: any) =>
      headers.map(key => {
        const val = record.data[key];
        return typeof val === 'string' && val.includes(',') ? `"${val}"` : val || '';
      }).join(',')
    );

    return [headerRow, ...rows].join('\n');
  } catch (error) {
    console.error('CSV export error:', error);
    throw error;
  }
};
