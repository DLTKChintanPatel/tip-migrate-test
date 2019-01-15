// LINT_TAG BF41C406581FEF17A4A3CC153DFE64BD856389F0A3D6D83979413FD160EB31E3

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CaCategoryListRequestDTO extends BaseRequestDTO{
    private String caType;
    private String caCategory;
    private String caCategoryDesc;
    private String RStatus;

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getCaCategory() {
        return caCategory;
    }

    public void setCaCategory(String caCategory) {
        this.caCategory = caCategory;
    }

    public String getCaCategoryDesc() {
        return caCategoryDesc;
    }

    public void setCaCategoryDesc(String caCategoryDesc) {
        this.caCategoryDesc = caCategoryDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
     
}
