// LINT_TAG 9B26BB9BBF755265A8B554AD6A0B69F4F493F59BA648C044797D7FB7EB90C8BC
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
public class DmGetDocumentSubscriptionRelRequestDTO extends BaseRequestDTO {
    private long dmsn;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }
}
