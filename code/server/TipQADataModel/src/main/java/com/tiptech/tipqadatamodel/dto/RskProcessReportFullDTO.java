// LINT_TAG FDD7CACC99DC524FA752E710390058327B9E860B3D2965958D3C58EB64FD0FE5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskProcessReport;

public class RskProcessReportFullDTO extends RskProcessReport {
    private String introText;
    private boolean introTextUpdated;
    private String closeText;
    private boolean closeTextUpdated;
    private String pageHeaderText;
    private boolean pageHeaderTextUpdated;
    private String pageFooterText;
    private boolean pageFooterTextUpdated;

    public String getIntroText() {
        return introText;
    }

    public void setIntroText(String introText) {
        this.introText = introText;
    }

    public boolean isIntroTextUpdated() {
        return introTextUpdated;
    }

    public void setIntroTextUpdated(boolean introTextUpdated) {
        this.introTextUpdated = introTextUpdated;
    }

    public String getCloseText() {
        return closeText;
    }

    public void setCloseText(String closeText) {
        this.closeText = closeText;
    }

    public boolean isCloseTextUpdated() {
        return closeTextUpdated;
    }

    public void setCloseTextUpdated(boolean closeTextUpdated) {
        this.closeTextUpdated = closeTextUpdated;
    }

    public String getPageHeaderText() {
        return pageHeaderText;
    }

    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    public boolean isPageHeaderTextUpdated() {
        return pageHeaderTextUpdated;
    }

    public void setPageHeaderTextUpdated(boolean pageHeaderTextUpdated) {
        this.pageHeaderTextUpdated = pageHeaderTextUpdated;
    }

    public String getPageFooterText() {
        return pageFooterText;
    }

    public void setPageFooterText(String pageFooterText) {
        this.pageFooterText = pageFooterText;
    }

    public boolean isPageFooterTextUpdated() {
        return pageFooterTextUpdated;
    }

    public void setPageFooterTextUpdated(boolean pageFooterTextUpdated) {
        this.pageFooterTextUpdated = pageFooterTextUpdated;
    }
}


