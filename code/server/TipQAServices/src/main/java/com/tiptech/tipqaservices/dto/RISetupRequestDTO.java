// LINT_TAG 63CE9FB1D9B9E52BEF8336B7C696BDAB29180D4E265582AAC2DC6C21F9198059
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
