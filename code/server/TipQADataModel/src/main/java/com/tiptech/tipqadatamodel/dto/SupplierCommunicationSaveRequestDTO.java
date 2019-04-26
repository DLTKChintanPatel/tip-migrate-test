// LINT_TAG 73CBD55F234B15D3A8E866CA5A395475838461792653E14C90C34C236E034944
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorLetterQm;
import com.tiptech.tipqadatamodel.domain.SupplierCommunicationMemo;

/**
 * author: mwi
 */
public class SupplierCommunicationSaveRequestDTO {

    private SrVendorLetter letterSetup;
    private String businessUnit;
    private String loginId;
    private String databaseType;
    private SupplierCommunicationMemo memoText;
    private SrVendorLetterQm letterSetupQm;

    public SrVendorLetter getLetterSetup() {
        return letterSetup;
    }

    public void setLetterSetup(SrVendorLetter letterSetup) {
        this.letterSetup = letterSetup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public SupplierCommunicationMemo getMemoText() {
        return memoText;
    }

    public void setMemoText(SupplierCommunicationMemo memoText) {
        this.memoText = memoText;
    }

    public SrVendorLetterQm getLetterSetupQm() {
        return letterSetupQm;
    }

    public void setLetterSetupQm(SrVendorLetterQm letterSetupQm) {
        this.letterSetupQm = letterSetupQm;
    }

    public String getDatabaseType() {
        return databaseType;
    }

    public void setDatabaseType(String databaseType) {
        this.databaseType = databaseType;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getDatabaseType() == null || this.getLetterSetupQm() == null || this.getLetterSetup() == null) {
//            String message = "Supplier Communication Save request expects a value for the following : \nReceived the values :\nDatabase Type : " + getDatabaseType()
//                    + ":\nLetter Setup Qm : " + getLetterSetupQm()
//                    + ":\nLetter Setup : " + getLetterSetup();
//            throw new IllegalArgumentException(message);
//        }
        result = true;

        return result;
    }

}
