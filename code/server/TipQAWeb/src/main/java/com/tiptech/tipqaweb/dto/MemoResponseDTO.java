package com.tiptech.tipqaweb.dto;

public class MemoResponseDTO extends BaseDTO {

    private String text;

    public MemoResponseDTO() {
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
    
}
