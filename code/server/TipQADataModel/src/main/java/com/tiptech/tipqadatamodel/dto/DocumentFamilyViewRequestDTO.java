// LINT_TAG CBFDFE43DF9B02EAAECEFE1DCB5FEFF4ADBAA2F5AE44ADCA5E8954E2E1B26377

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class DocumentFamilyViewRequestDTO extends BaseRequestDTO{
    private Long dmsn;
    boolean showAll;

    private Boolean unAuthorizedDmViewer;

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public boolean isShowAll() {
        return showAll;
    }

    public void setShowAll(boolean showAll) {
        this.showAll = showAll;
    }

    public Boolean getUnAuthorizedDmViewer() {
        return unAuthorizedDmViewer;
    }

    public void setUnAuthorizedDmViewer(Boolean unAuthorizedDmViewer) {
        this.unAuthorizedDmViewer = unAuthorizedDmViewer;
    }
}
