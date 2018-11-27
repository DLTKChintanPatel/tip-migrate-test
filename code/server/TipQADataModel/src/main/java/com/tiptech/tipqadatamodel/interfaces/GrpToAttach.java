// LINT_TAG A269302EAE58F09385A09A3898C4633DCFFA5DF14F2DC006B9E635232BC22FD0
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

    public String getRStatus();

    public void setRStatus(String rStatus);

}
