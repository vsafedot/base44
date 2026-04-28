import { DynamicData } from '../db';
import { getTableName } from '../db/dynamicSchema';
import { APIConfig } from '../types';

export const executeApiAction = async (
  apiConfig: APIConfig,
  userId: string,
  configId: string,
  data?: any,
  params?: any
) => {
  const tableName = apiConfig.table;
  
  if (!tableName) {
    throw new Error('Table name required for API action');
  }

  switch (apiConfig.action) {
    case 'list':
      return listRecords(tableName, userId, configId, params);
    case 'read':
      return readRecord(tableName, userId, configId, params.id);
    case 'create':
      return createRecord(tableName, userId, configId, data);
    case 'update':
      return updateRecord(tableName, userId, configId, params.id, data);
    case 'delete':
      return deleteRecord(tableName, userId, configId, params.id);
    default:
      throw new Error(`Unknown action: ${apiConfig.action}`);
  }
};

const listRecords = async (tableName: string, userId: string, configId: string, params: any) => {
  const limit = parseInt(params?.limit) || 100;
  const offset = parseInt(params?.offset) || 0;
  
  const records = await DynamicData.find({ userId, configId, tableName })
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(offset)
    .lean();
  
  return records.map(r => ({ id: r._id.toString(), ...r.data }));
};

const readRecord = async (tableName: string, userId: string, configId: string, id: string) => {
  const record = await DynamicData.findOne({ _id: id, userId, configId, tableName }).lean();
  
  if (!record) {
    throw new Error('Record not found');
  }
  
  return { id: record._id.toString(), ...record.data };
};

const createRecord = async (tableName: string, userId: string, configId: string, data: any) => {
  const record = await DynamicData.create({
    userId,
    configId,
    tableName,
    data
  });
  
  return { id: record._id.toString(), ...record.data };
};

const updateRecord = async (
  tableName: string,
  userId: string,
  configId: string,
  id: string,
  data: any
) => {
  const record = await DynamicData.findOneAndUpdate(
    { _id: id, userId, configId, tableName },
    { data, updatedAt: new Date() },
    { new: true }
  ).lean();
  
  if (!record) {
    throw new Error('Record not found');
  }
  
  return { id: record._id.toString(), ...record.data };
};

const deleteRecord = async (tableName: string, userId: string, configId: string, id: string) => {
  const record = await DynamicData.findOneAndDelete({ _id: id, userId, configId, tableName }).lean();
  
  if (!record) {
    throw new Error('Record not found');
  }
  
  return { id: record._id.toString(), ...record.data };
};
