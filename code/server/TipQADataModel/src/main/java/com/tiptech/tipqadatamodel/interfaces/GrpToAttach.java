// LINT_TAG E7C6C59A460F564B7BDF0E06DC98102E6D89BB9C14E6DA82CA4838FC0865007F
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
