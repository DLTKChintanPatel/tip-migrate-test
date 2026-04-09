package com.tiptech.tipqaservices.dto;

public class SpcSessionLinkCheckResponseDTO {
    private boolean hasSpcSession;
    private String spcParam;

    public boolean isHasSpcSession() { return hasSpcSession; }
    public void setHasSpcSession(boolean hasSpcSession) { this.hasSpcSession = hasSpcSession; }
    public String getSpcParam() { return spcParam; }
    public void setSpcParam(String spcParam) { this.spcParam = spcParam; }
}
