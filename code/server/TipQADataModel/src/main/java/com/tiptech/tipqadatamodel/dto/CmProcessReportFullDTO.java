// LINT_TAG 6E8ACF5C8DC1DEA978E7C4A6D937AE28814989394A73D860BE4C8A7907F0009F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmProcessReport;

public class CmProcessReportFullDTO extends CmProcessReport {
    private String introText;
    private boolean introTextUpdated;
    private String closeText;
    private boolean closeTextUpdated;
    private String pageHeaderText;
    private boolean pageHeaderTextUpdated;
    private String pageFooterText;
    private boolean pageFooterTextUpdated;

    @Override
    public String getIntroText() {
        return introText;
    }

    @Override
    public void setIntroText(String introText) {
        this.introText = introText;
    }

    public boolean isIntroTextUpdated() {
        return introTextUpdated;
    }

    public void setIntroTextUpdated(boolean introTextUpdated) {
        this.introTextUpdated = introTextUpdated;
    }

    @Override
    public String getCloseText() {
        return closeText;
    }

    @Override
    public void setCloseText(String closeText) {
        this.closeText = closeText;
    }

    public boolean isCloseTextUpdated() {
        return closeTextUpdated;
    }

    public void setCloseTextUpdated(boolean closeTextUpdated) {
        this.closeTextUpdated = closeTextUpdated;
    }

    @Override
    public String getPageHeaderText() {
        return pageHeaderText;
    }

    @Override
    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    public boolean isPageHeaderTextUpdated() {
        return pageHeaderTextUpdated;
    }

    public void setPageHeaderTextUpdated(boolean pageHeaderTextUpdated) {
        this.pageHeaderTextUpdated = pageHeaderTextUpdated;
    }

    @Override
    public String getPageFooterText() {
        return pageFooterText;
    }

    @Override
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


