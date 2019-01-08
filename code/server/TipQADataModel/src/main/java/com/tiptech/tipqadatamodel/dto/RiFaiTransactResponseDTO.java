
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import java.util.List;

/**
 *
 * @author Anand
 */
public class RiFaiTransactResponseDTO extends BaseDTO{
    
    List<RiFirstArticleTransact> riFAITransactList;

    public List<RiFirstArticleTransact> getRiFAITransactList() {
        return riFAITransactList;
    }

    public void setRiFAITransactList(List<RiFirstArticleTransact> riFAITransactList) {
        this.riFAITransactList = riFAITransactList;
    }

}
