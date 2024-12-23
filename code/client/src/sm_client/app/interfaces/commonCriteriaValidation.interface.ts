export interface CommonCriteriaValidationInterface<T> {
    getCriteriaDetails(): Promise<T>;
    overWriteDataWithHistory(historyData: T): void;
    setReactivationFlag(flag: boolean): void;
    isRecordActive(record: T): boolean;
}