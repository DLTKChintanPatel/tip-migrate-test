// LINT_TAG E450EC32179A4B70BD345BF3DC239CABCDE116634203AE01AD3D1E23DC72B097
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CustomerMasterSaveAddressResponseDTO extends BaseDTO{
    private List<GCustomerSites> gCustomerSites;

    public List<GCustomerSites> getgCustomerSites() {
        return gCustomerSites;
    }

    public void setgCustomerSites(List<GCustomerSites> gCustomerSites) {
        this.gCustomerSites = gCustomerSites;
    }

}
