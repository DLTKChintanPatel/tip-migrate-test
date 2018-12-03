// LINT_TAG 2C7734A708322BC01F0D123283C584ECFF24D6790E5457FB860FF2C2A82A6494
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
    private String pageHeaderText;
    private String pageFooterText;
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

    public String getPageHeaderText() {
        return pageHeaderText;
    }

    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    public String getPageFooterText() {
        return pageFooterText;
    }

    public void setPageFooterText(String pageFooterText) {
        this.pageFooterText = pageFooterText;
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
