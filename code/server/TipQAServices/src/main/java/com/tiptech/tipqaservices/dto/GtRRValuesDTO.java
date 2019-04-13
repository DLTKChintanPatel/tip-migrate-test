// LINT_TAG 50FDDBDDEE3C176D90F9DEC4C566D4590939660ABDCADEFBAE3E77F0DEC8DB0D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.GageRRAnalysisObj;
import com.tiptech.tipqadatamodel.dto.GtRrDetailsResultsDTO;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class GtRRValuesDTO extends RequestDTO {

    private GageRRAnalysisObj header;
    private List<GtRrDetailsResultsDTO> details;
    private String message;

    public GtRRValuesDTO() {
    }

    public GageRRAnalysisObj getHeader() {
        return header;
    }

    public void setHeader(GageRRAnalysisObj header) {
        this.header = header;
    }

    public List<GtRrDetailsResultsDTO> getDetails() {
        return details;
    }

    public void setDetails(List<GtRrDetailsResultsDTO> details) {
        this.details = details;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getHeader() == null) {
            message = addMessage(message, "\nGtRrHeader  : missing ");
        } else {
            if(StringUtils.isEmpty(header.getBusinessUnit())) {
                message = addMessage(message, "\nBusiness Unit : ");
                message.append(header.getBusinessUnit());
            }
        }
        return message;
    }
}
