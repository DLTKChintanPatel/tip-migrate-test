export interface ColumnMetadata {
  name: string; // The display name of the column
  type: string; // The type of the column
}
export class ColumnMappingUtil {
   
    private static columnMapping: { [key: string]: ColumnMetadata } = {};
  
    // Populate the mapping
    static setMapping(dataField: string, metadata: ColumnMetadata): void {
      ColumnMappingUtil.columnMapping[dataField] = metadata;
    }
  
    // Get the entire mapping or a specific entry
    static getMapping(dataField?: string): ColumnMetadata | { [key: string]: ColumnMetadata } {
      return dataField ? ColumnMappingUtil.columnMapping[dataField] : ColumnMappingUtil.columnMapping;
    }
  }