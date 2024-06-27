export interface BaseCommonCriteriaInterface<T> {
    getCriteriaDetails(): Promise<T>;
    overWriteDataWithHistory(historyData: T): void;
    getCritCodeFieldId(): string;
    setReactivationFlag(flag: boolean): void;
}