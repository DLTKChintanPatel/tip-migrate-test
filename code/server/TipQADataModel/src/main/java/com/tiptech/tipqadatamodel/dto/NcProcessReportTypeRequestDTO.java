// LINT_TAG 7EB291AE1242CAF80C9B0DB7CAB01CC8E3A16983763E0843CC3EF7379E9AC531
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcProcessReport;

/**
 *
 * @author rs
 */
public class NcProcessReportTypeRequestDTO extends BaseRequestDTO{
    private NcProcessReport processRecord;
    private String headerMemo;
    private boolean headerEdited;
    private String introductionMemo;
    private boolean introductionEdited;
    private String closingMemo;
    private boolean  closingEdited;
    private String footerMemo;
    private boolean footerEdited;
    private boolean isNew;
    private boolean delete;

    public boolean isDelete() {
        return delete;
    }

    public void setDelete(boolean delete) {
        this.delete = delete;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public NcProcessReport getProcessRecord() {
        return processRecord;
    }

    public void setProcessRecord(NcProcessReport processRecord) {
        this.processRecord = processRecord;
    }

    public String getHeaderMemo() {
        return headerMemo;
    }

    public void setHeaderMemo(String headerMemo) {
        this.headerMemo = headerMemo;
    }

    public boolean isHeaderEdited() {
        return headerEdited;
    }

    public void setHeaderEdited(boolean headerEdited) {
        this.headerEdited = headerEdited;
    }

    public String getIntroductionMemo() {
        return introductionMemo;
    }

    public void setIntroductionMemo(String introductionMemo) {
        this.introductionMemo = introductionMemo;
    }

    public boolean isIntroductionEdited() {
        return introductionEdited;
    }

    public void setIntroductionEdited(boolean introductionEdited) {
        this.introductionEdited = introductionEdited;
    }

    public String getClosingMemo() {
        return closingMemo;
    }

    public void setClosingMemo(String closingMemo) {
        this.closingMemo = closingMemo;
    }

    public boolean isClosingEdited() {
        return closingEdited;
    }

    public void setClosingEdited(boolean closingEdited) {
        this.closingEdited = closingEdited;
    }

    public String getFooterMemo() {
        return footerMemo;
    }

    public void setFooterMemo(String footerMemo) {
        this.footerMemo = footerMemo;
    }

    public boolean isFooterEdited() {
        return footerEdited;
    }

    public void setFooterEdited(boolean footerEdited) {
        this.footerEdited = footerEdited;
    }
}
