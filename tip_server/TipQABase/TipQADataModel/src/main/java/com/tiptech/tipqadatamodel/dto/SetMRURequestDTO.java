package com.tiptech.tipqadatamodel.dto;

public class SetMRURequestDTO {
    
    private String loginId;
    private String lData;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getlData() {
        return lData;
    }

    public void setlData(String lData) {
        this.lData = lData;
    }    
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n loginId : ")
                .append(this.loginId)
                .append("/n lData : ")
                .append(this.lData);
                
            return strBu.toString(); 
    }
}
