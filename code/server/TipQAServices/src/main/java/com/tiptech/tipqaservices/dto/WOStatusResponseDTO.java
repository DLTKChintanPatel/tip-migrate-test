//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.WOTCRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WOIPRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WONCRecordsDTO;
import java.util.ArrayList;
import java.util.List;
import com.tiptech.tipqadatamodel.dto.WOTIRecordsDTO;

public class WOStatusResponseDTO extends BaseDTO{
    private List<WOIPRecordsDTO> ip;
    private List<WONCRecordsDTO> nc;
    private List<WOTCRecordsDTO> tc;
    private List<WOTIRecordsDTO> ti;
    private Boolean partIsOnHold;
    
    public WOStatusResponseDTO() {
        super();
        this.ip = new ArrayList<>();
        this.nc = new ArrayList<>();
        this.tc = new ArrayList<>();
    }
    public List<WOIPRecordsDTO> getIp() {
        return ip;
    }

    public void setIp(List<WOIPRecordsDTO> ip) {
        this.ip = ip;
    }

    public List<WONCRecordsDTO> getNc() {
        return nc;
    }

    public void setNc(List<WONCRecordsDTO> nc) {
        this.nc = nc;
    }

    public List<WOTCRecordsDTO> getTc() {
        return tc;
    }

    public void setTc(List<WOTCRecordsDTO> tc) {
        this.tc = tc;
    }

    public List<WOTIRecordsDTO> getTi() {
        return ti;
    }

    public void setTi(List<WOTIRecordsDTO> ti) {
        this.ti = ti;
    }

    public Boolean getPartIsOnHold() {
        return partIsOnHold;
    }

    public void setPartIsOnHold(Boolean partIsOnHold) {
        this.partIsOnHold = partIsOnHold;
    }
    
    
}
