// LINT_TAG B61B0AFFDABB90264B1AD92B07D47BA0B234B01A001B91B062FDBF0C64BBA993
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RIFirstArticleResponseDTO extends BaseDTO {

    private RiFirstArticle riFirstArticle;
    private List<RiFirstArticleTransact> riFaTrans;

    public RIFirstArticleResponseDTO() {
    }

    public RiFirstArticle getRiFirstArticle() {
        return riFirstArticle;
    }

    public void setRiFirstArticle(RiFirstArticle riFirstArticle) {
        this.riFirstArticle = riFirstArticle;
    }

    public List<RiFirstArticleTransact> getRiFaTrans() {
        return riFaTrans;
    }

    public void setRiFaTrans(List<RiFirstArticleTransact> riFaTrans) {
        this.riFaTrans = riFaTrans;
    }

}
