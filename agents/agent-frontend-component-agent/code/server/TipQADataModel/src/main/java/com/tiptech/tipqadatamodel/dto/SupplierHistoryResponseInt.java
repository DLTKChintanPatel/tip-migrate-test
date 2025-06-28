// LINT_TAG 1DA66A083C895B000CC8176022E844E6047717A0C74091F2200125ACB709E123
package com.tiptech.tipqadatamodel.dto;

public interface SupplierHistoryResponseInt {
    long getSupplierRevision(); //supplierRevision
    String getMainRecordIdentity(); // mainRecordIdentity
    long getMtsnForHistory(); //mtsnForHistory
    long getAttachmentGrpForHistory(); //attachmentGrpForHistory
}
