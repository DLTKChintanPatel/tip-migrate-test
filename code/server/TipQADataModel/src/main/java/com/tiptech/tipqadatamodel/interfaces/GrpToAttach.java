// LINT_TAG 24FB34B341ACD24F91FC67C7A3F601920BB70C5A20E9616F3B398DCFECC7FB36
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.interfaces;

/**
 *
 * @author Paul
 */
public interface GrpToAttach {
    
    public long getPk();

    public long getAttachmentGrp();

    public void setAttachmentGrp(long attachmentGrp);

    public long getAtRev();

    public void setAtRev(long atRev);

    public long getAtSn();

    public void setAtSn(long atSn);

    public String getBusinessUnit();

    public void setBusinessUnit(String businessUnit);

    public String getrStatus();

    public void setrStatus(String rStatus);

}
