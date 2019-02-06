package com.tiptech.tipqaservices.dto;

public class MemoResponseDTO extends MemoRequestDTO {

    private long ipMemoTextPk;
    private String text;
    private String memoHtml;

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

    public String getMemoHtml() {
        return memoHtml;
    }

    public void setMemoHtml(String memoHtml) {
        this.memoHtml = memoHtml;
    }

    @Override
    public String toString() {
        return "MemoResponseDTO{" + "ipMemoTextPk=" + ipMemoTextPk + ", text=" + text + ", memoHtml=" + memoHtml + '}';
    }
    
    
}