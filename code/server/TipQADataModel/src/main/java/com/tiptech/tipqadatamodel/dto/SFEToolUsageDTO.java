package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class SFEToolUsageDTO {

    private String toolNum;
    private String toolNumDesc;

    public SFEToolUsageDTO(){
        
    }
    
    public SFEToolUsageDTO(Object[] queryResult){
        this.toolNum = (String)queryResult[0];
        this.toolNumDesc = (String)queryResult[1];
    }    
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

}
