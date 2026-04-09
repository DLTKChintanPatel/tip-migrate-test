// LINT_TAG AD3407AE2A208E1F6DFE3A4C98975CEA966A57F06225A84EF06E711401007006
package com.tiptech.tipqadatamodel.dto;

public class RiRecordDeleteRequestDTO extends BaseRequestDTO {
    private long risn;
    private boolean deleteSpcSession;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public boolean isDeleteSpcSession() {
        return deleteSpcSession;
    }

    public void setDeleteSpcSession(boolean deleteSpcSession) {
        this.deleteSpcSession = deleteSpcSession;
    }
}
