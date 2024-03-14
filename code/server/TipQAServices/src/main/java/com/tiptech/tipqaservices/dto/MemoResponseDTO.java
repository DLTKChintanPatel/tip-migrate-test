// LINT_TAG 93B277AEFF40704F2DF97EA4D6AD33BBFF7CA99F240645D3670CB9F8E1A236E7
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