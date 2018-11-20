// LINT_TAG FB527DC1F86B8DE10DE08511F32A686316AF6433634B94B34A1982EE81EA2D28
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

    public RISetupRequestDTO() {
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(riSetup == null) {
            message = addMessage(message, "\nRiSetup : ");
            message.append(riSetup);
        }
        return message;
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
}
