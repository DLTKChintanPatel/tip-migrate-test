// LINT_TAG 4BAC3B51BF1E66821936B1E9A875B1CF0EA84CA7ECC12C07D5C6EFA8D19187F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.convertriresult.interfaces;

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
