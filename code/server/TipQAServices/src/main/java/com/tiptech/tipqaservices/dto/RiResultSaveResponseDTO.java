// LINT_TAG D00DBB8C304BD0DF0E6B1E209843FD08070417DC4E44B956A7AF7A4E0E0DB283
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RiResultSaveResponseDTO extends BaseDTO {

    private RiRecord riRecord;
    private List<RiTransact> transactList;
    private RiFirstArticle riFirstArticle;
    private List<RiFirstArticleTransact> faTransactList;

    public RiResultSaveResponseDTO() {
    }

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public List<RiTransact> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransact> transactList) {
        this.transactList = transactList;
    }

    public RiFirstArticle getRiFirstArticle() {
        return riFirstArticle;
    }

    public void setRiFirstArticle(RiFirstArticle riFirstArticle) {
        this.riFirstArticle = riFirstArticle;
    }

    public List<RiFirstArticleTransact> getFaTransactList() {
        return faTransactList;
    }

    public void setFaTransactList(List<RiFirstArticleTransact> faTransactList) {
        this.faTransactList = faTransactList;
    }

}
