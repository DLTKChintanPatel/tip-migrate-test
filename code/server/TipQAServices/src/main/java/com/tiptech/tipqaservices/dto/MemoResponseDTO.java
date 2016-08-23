package com.tiptech.tipqaservices.dto;

public class MemoResponseDTO extends MemoRequestDTO {

    private long ipMemoTextPk;
    private String text;

    public MemoResponseDTO() {
        super();
        this.text = "";
    }
    public long getIpMemoTextPk() {
        return ipMemoTextPk;
    }

    public void setIpMemoTextPk(long ipMemoTextPk) {
        this.ipMemoTextPk = ipMemoTextPk;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
 
}