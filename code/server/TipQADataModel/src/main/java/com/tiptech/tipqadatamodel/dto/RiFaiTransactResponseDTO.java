// LINT_TAG E35CAA5CCD2E4754022DED0CCE32EF6FB602E8346D5D98B18F978215CA2DF88E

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
