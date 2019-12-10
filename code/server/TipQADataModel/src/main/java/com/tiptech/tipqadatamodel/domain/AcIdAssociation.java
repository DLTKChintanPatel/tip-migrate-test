// LINT_TAG 238F5750D21566BC081C0F3AE4070DD4692D2D878F06F14218FF6984EA6EA36E
package com.tiptech.tipqadatamodel.domain;

public class AcIdAssociation extends DomainBase {

    private long acIdAssociationPk;
    private String loginid;
    private String association;
    private String associationType;

    public AcIdAssociation() {
    }

    public AcIdAssociation(String loginid, String association, String associationType) {
        this.loginid = loginid;
        this.association = association;
        this.associationType = associationType;
    }

    public AcIdAssociation(long acIdAssociationPk, String loginid, String association, String associationType) {
        this.acIdAssociationPk = acIdAssociationPk;
        this.loginid = loginid;
        this.association = association;
        this.associationType = associationType;
    }
    
    public long getAcIdAssociationPk() {
        return acIdAssociationPk;
    }

    public void setAcIdAssociationPk(long acIdAssociationPk) {
        this.acIdAssociationPk = acIdAssociationPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getAssociation() {
        return association;
    }

    public void setAssociation(String association) {
        this.association = association;
    }

    public String getAssociationType() {
        return associationType;
    }

    public void setAssociationType(String associationType) {
        this.associationType = associationType;
    }
    
}


