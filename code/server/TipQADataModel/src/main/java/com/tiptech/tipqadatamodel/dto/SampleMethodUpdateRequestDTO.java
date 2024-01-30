// LINT_TAG 730A37D1E1895F8BDCC98F8AD47C0F18B058816E6461ED1E15256703B8F55F4D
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
public class SampleMethodUpdateRequestDTO extends BaseRequestDTO{
    private GSamplePlansDTO sampleMethod;
    private boolean isNew;
    private boolean isDeleting;

    public GSamplePlansDTO getSampleMethod() {
        return sampleMethod;
    }

    public void setSampleMethod(GSamplePlansDTO sampleMethod) {
        this.sampleMethod = sampleMethod;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
}
