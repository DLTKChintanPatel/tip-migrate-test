// LINT_TAG A309A173B5B3FE30498A964A4F14A360C677E4F2A6D10470BEC07A05CADD139D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.NcTracePopupDetail;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class NcTracePopupDetailInfoDTO extends NcTracePopupDetail{
    private String partDesc;
    private String partCritDesc;

    public NcTracePopupDetailInfoDTO(Object[] element) {
        this.partNumber =(String)element[0];
        this.serialNumber = (String)element[1];
        this.whoModified = (String)element[2];
        this.dateModified = (Date)element[3];
        this.ncsn = (element[4] == null ? 0 : ((Number)element[4]).longValue());
        this.popupId = (element[5] == null ? 0 : ((Number)element[5]).longValue());
        this.ncTracePopupDetailPk = (element[6] == null ? 0 : ((Number)element[6]).longValue());
        this.businessUnit = (String)element[7];
        this.partDesc = (String)element[8];
        this.partCritDesc = (String)element[10];
    }
    
    

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartCritDesc() {
        return partCritDesc;
    }

    public void setPartCritDesc(String partCritDesc) {
        this.partCritDesc = partCritDesc;
    }
    
    
}
