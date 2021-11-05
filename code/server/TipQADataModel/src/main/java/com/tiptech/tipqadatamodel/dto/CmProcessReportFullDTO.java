// LINT_TAG 57D01F6B4876DA43DAF79E8218F7C7B788A6D72869B25DA6EF6854337F145F97
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmProcessReport;

public class CmProcessReportFullDTO extends CmProcessReport {
    private boolean introTextUpdated;
    private boolean closeTextUpdated;
    private boolean pageHeaderTextUpdated;
    private boolean pageFooterTextUpdated;
    

    public boolean isIntroTextUpdated() {
        return introTextUpdated;
    }

    public void setIntroTextUpdated(boolean introTextUpdated) {
        this.introTextUpdated = introTextUpdated;
    }

    public boolean isCloseTextUpdated() {
        return closeTextUpdated;
    }

    public void setCloseTextUpdated(boolean closeTextUpdated) {
        this.closeTextUpdated = closeTextUpdated;
    }

    public boolean isPageHeaderTextUpdated() {
        return pageHeaderTextUpdated;
    }

    public void setPageHeaderTextUpdated(boolean pageHeaderTextUpdated) {
        this.pageHeaderTextUpdated = pageHeaderTextUpdated;
    }

    public boolean isPageFooterTextUpdated() {
        return pageFooterTextUpdated;
    }

    public void setPageFooterTextUpdated(boolean pageFooterTextUpdated) {
        this.pageFooterTextUpdated = pageFooterTextUpdated;
    }
}


