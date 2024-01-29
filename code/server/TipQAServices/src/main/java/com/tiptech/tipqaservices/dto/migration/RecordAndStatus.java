package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqaservices.enums.MigrationEnums;

public class RecordAndStatus<T> {
    private T record;
    private MigrationEnums.MigrationStatus status;

    public RecordAndStatus(T record) {
        this.record = record;
        this.status = MigrationEnums.MigrationStatus.UNVISITED;
    }

    public RecordAndStatus(T record, MigrationEnums.MigrationStatus status) {
        this.record = record;
        this.status = status;
    }

    public T getRecord() {
        return record;
    }

    public void setRecord(T record) {
        this.record = record;
    }

    public MigrationEnums.MigrationStatus getStatus() {
        return status;
    }

    public void setStatus(MigrationEnums.MigrationStatus status) {
        this.status = status;
    }
}
