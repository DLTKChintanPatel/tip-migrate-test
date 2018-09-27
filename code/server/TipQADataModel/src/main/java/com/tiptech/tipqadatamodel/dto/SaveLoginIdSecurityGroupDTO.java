// LINT_TAG 9A5C84CF22C3F26E26A09D607E14A02530207F58FF09ECBDEBF8E84ABC752338
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class SaveLoginIdSecurityGroupDTO {
    private String whoModified;
    private Date dateModified;
    private long acIdSecgrpRelPk;

    public SaveLoginIdSecurityGroupDTO() {
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getAcIdSecgrpRelPk() {
        return acIdSecgrpRelPk;
    }

    public void setAcIdSecgrpRelPk(long acIdSecgrpRelPk) {
        this.acIdSecgrpRelPk = acIdSecgrpRelPk;
    }
    
}
