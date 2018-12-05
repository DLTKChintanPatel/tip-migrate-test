// LINT_TAG F34D5195F729EB25552DB5674F42B3EE40B04CC3F07F400C621BFA3F566DA01D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.RequestDTO;

/**
 *
 * @author Paul
 */
public class RISetupRequestDTO extends RequestDTO {

    private RiSetup riSetup;
    private String commentsText;
    private boolean commentsChanged;
    private String pageHeaderText;
    private boolean pageHeaderChanged;
    private String pageFooterText;
    private boolean pageFooterChanged;
    private String screenName;
    private String layoutObject;

    public RISetupRequestDTO() {
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public boolean isCommentsChanged() {
        return commentsChanged;
    }

    public void setCommentsChanged(boolean commentsChanged) {
        this.commentsChanged = commentsChanged;
    }

    public String getPageHeaderText() {
        return pageHeaderText;
    }

    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    public boolean isPageHeaderChanged() {
        return pageHeaderChanged;
    }

    public void setPageHeaderChanged(boolean pageHeaderChanged) {
        this.pageHeaderChanged = pageHeaderChanged;
    }

    public String getPageFooterText() {
        return pageFooterText;
    }

    public void setPageFooterText(String pageFooterText) {
        this.pageFooterText = pageFooterText;
    }

    public boolean isPageFooterChanged() {
        return pageFooterChanged;
    }

    public void setPageFooterChanged(boolean pageFooterChanged) {
        this.pageFooterChanged = pageFooterChanged;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getLayoutObject() {
        return layoutObject;
    }

    public void setLayoutObject(String layoutObject) {
        this.layoutObject = layoutObject;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getRiSetup() == null) {
            message = addMessage(message, "\nRiSetup : ");
            message.append(getRiSetup());
        }
        return message;
    }

}
