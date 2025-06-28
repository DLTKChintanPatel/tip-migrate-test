// LINT_TAG 3D6955BD4F3A5E51178FD33DE59C889F78E48EDBB157123BEEB58D901D8A1C4B

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcGeneralProcessDataDTO {
    private String processCode;
    private String processDesc;
    private String businessUnit;

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
