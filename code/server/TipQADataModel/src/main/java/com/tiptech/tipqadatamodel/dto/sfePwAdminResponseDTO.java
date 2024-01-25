package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfePwadmin;

/**
 *
 * @author Anand
 */
public class sfePwAdminResponseDTO extends BaseDTO{
    private SfePwadmin sfePwAdmin;

    public SfePwadmin getSfePwAdmin() {
        return sfePwAdmin;
    }

    public void setSfePwAdmin(SfePwadmin sfePwAdmin) {
        this.sfePwAdmin = sfePwAdmin;
    }

    @Override
    public String toString() {
        return "sfePwAdminResponseDTO{" + "sfePwAdmin=" + sfePwAdmin + '}';
    }

}
