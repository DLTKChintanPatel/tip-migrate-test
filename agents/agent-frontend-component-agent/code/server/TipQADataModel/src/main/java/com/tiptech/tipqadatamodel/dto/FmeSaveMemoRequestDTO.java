// LINT_TAG 597027816FE38DB1147493CE4A884E1F8E5C930F7FD915A3F862A9F55758C48D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FmeSaveMemoRequestDTO extends BaseRequestDTO{
    private String memoText;
    private String module;

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }
}
