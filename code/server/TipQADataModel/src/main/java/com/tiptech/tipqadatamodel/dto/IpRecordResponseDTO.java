// LINT_TAG D39A95DD86BDE56AE870D18192EA3C3702A586361C93289CACBB3BF1FF841290
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpRecord;

public class IpRecordResponseDTO extends BaseDTO {
    private IpRecord ipRecord;

    public IpRecord getIpRecord() {
        return ipRecord;
    }

    public void setIpRecord(IpRecord ipRecord) {
        this.ipRecord = ipRecord;
    }
}
