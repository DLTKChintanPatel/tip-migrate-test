export interface CommonCriteriaValidationInterface<T> {
    getCriteriaDetails(): Promise<T>;
    overWriteDataWithHistory(historyData: T): void;
    getCritCodeFieldId(): string;
    setReactivationFlag(flag: boolean): void;
    isRecordActive(record: T): boolean;
}