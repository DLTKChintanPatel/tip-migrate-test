/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain.facade;

import java.sql.Clob;

/**
 *
 * @author avmin
 */
public interface MemoTextIntfc {
    public String getRStatus();
    public void setRStatus(String RStatus);
    public long getPk();
    public void setPk(Long pk);
    public String getBusinessUnit();
    public void setBusinessUnit(String businessUnit);
    public long getMtsn();
    public void setMtsn(long mtsn);
    public Clob getMemoText();
    public void setMemoText(Clob memoText);
    
}
