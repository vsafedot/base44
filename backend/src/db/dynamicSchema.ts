import { DynamicData } from './index';
import { TableSchema } from '../types';

// MongoDB doesn't need schema creation, but we keep this for API compatibility
export const createTableFromSchema = async (
  schema: TableSchema,
  userId: string
): Promise<void> => {
  try {
    console.log(`Schema registered for table: ${schema.name}`);
    // MongoDB is schemaless, so we don't need to create tables
    // Data will be stored in DynamicData collection with tableName field
  } catch (error) {
    console.error(`Error registering schema ${schema.name}:`, error);
  }
};

export const dropTable = async (tableName: string, userId: string): Promise<void> => {
  try {
    await DynamicData.deleteMany({ userId, tableName });
    console.log(`Data for table ${tableName} deleted successfully`);
  } catch (error) {
    console.error(`Error deleting table ${tableName}:`, error);
  }
};

export const getTableName = (userId: string, tableName: string): string => {
  // For MongoDB, we just return the tableName as-is
  // User isolation is handled by userId field in documents
  return tableName;
};
