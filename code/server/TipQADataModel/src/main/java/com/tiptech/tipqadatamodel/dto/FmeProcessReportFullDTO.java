// LINT_TAG 95CB9DF6CCC13BD26CFAC0D251FBC0793E209DF003D67DD7B9B15C6CC16606D6
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeProcessReport;

public class FmeProcessReportFullDTO extends FmeProcessReport {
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


