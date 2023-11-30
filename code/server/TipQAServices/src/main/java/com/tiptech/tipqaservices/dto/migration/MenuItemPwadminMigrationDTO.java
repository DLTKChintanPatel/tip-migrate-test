package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.MdPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MenuItemPwadminMigrationDTO {
    Map<String, List<AcPwadmin>> acPwadminMap = new HashMap<>();
    Map<String, List<NcPwadmin>> ncPwadminMap = new HashMap<>();
    Map<String, List<RiPwadmin>> RiPwadminMap = new HashMap<>();
    Map<String, List<CaPwadmin>> CaPwadminMap = new HashMap<>();
    Map<String, List<ChPwadmin>> ChPwadminMap = new HashMap<>();
    Map<String, List<AmPwadmin>> AmPwadminMap = new HashMap<>();
    Map<String, List<DmPwadmin>> DmPwadminMap = new HashMap<>();
    Map<String, List<SrPwadmin>> SrPwadminMap = new HashMap<>();
    Map<String, List<TmPwadmin>> TmPwadminMap = new HashMap<>();
    Map<String, List<IpPwadmin>> IpPwadminMap = new HashMap<>();
    Map<String, List<SnPwadmin>> SnPwadminMap = new HashMap<>();
    Map<String, List<SpcPwadmin>> SpcPwadminMap = new HashMap<>();
    Map<String, List<GtPwadmin>> GtPwadminMap = new HashMap<>();
    Map<String, List<SfePwadmin>> SfePwadminMap = new HashMap<>();
    Map<String, List<TcmPwadmin>> TcmPwadminMap = new HashMap<>();
    Map<String, List<MdPwadmin>> MdPwadminMap = new HashMap<>();
    Map<String, List<ApqPwadmin>> ApqPwadminMap = new HashMap<>();
    Map<String, List<FmePwadmin>> FmePwadminMap = new HashMap<>();
    Map<String, List<RskPwadmin>> RskPwadminMap = new HashMap<>();
    Map<String, List<CmPwadmin>> CmPwadminMap = new HashMap<>();

    public Map<String, List<AcPwadmin>> getAcPwadminMap() {
        return acPwadminMap;
    }

    public void setAcPwadminMap(Map<String, List<AcPwadmin>> acPwadminMap) {
        this.acPwadminMap = acPwadminMap;
    }

    public Map<String, List<NcPwadmin>> getNcPwadminMap() {
        return ncPwadminMap;
    }

    public void setNcPwadminMap(Map<String, List<NcPwadmin>> ncPwadminMap) {
        this.ncPwadminMap = ncPwadminMap;
    }

    public Map<String, List<RiPwadmin>> getRiPwadminMap() {
        return RiPwadminMap;
    }

    public void setRiPwadminMap(Map<String, List<RiPwadmin>> riPwadminMap) {
        RiPwadminMap = riPwadminMap;
    }

    public Map<String, List<CaPwadmin>> getCaPwadminMap() {
        return CaPwadminMap;
    }

    public void setCaPwadminMap(Map<String, List<CaPwadmin>> caPwadminMap) {
        CaPwadminMap = caPwadminMap;
    }

    public Map<String, List<ChPwadmin>> getChPwadminMap() {
        return ChPwadminMap;
    }

    public void setChPwadminMap(Map<String, List<ChPwadmin>> chPwadminMap) {
        ChPwadminMap = chPwadminMap;
    }

    public Map<String, List<AmPwadmin>> getAmPwadminMap() {
        return AmPwadminMap;
    }

    public void setAmPwadminMap(Map<String, List<AmPwadmin>> amPwadminMap) {
        AmPwadminMap = amPwadminMap;
    }

    public Map<String, List<DmPwadmin>> getDmPwadminMap() {
        return DmPwadminMap;
    }

    public void setDmPwadminMap(Map<String, List<DmPwadmin>> dmPwadminMap) {
        DmPwadminMap = dmPwadminMap;
    }

    public Map<String, List<SrPwadmin>> getSrPwadminMap() {
        return SrPwadminMap;
    }

    public void setSrPwadminMap(Map<String, List<SrPwadmin>> srPwadminMap) {
        SrPwadminMap = srPwadminMap;
    }

    public Map<String, List<TmPwadmin>> getTmPwadminMap() {
        return TmPwadminMap;
    }

    public void setTmPwadminMap(Map<String, List<TmPwadmin>> tmPwadminMap) {
        TmPwadminMap = tmPwadminMap;
    }

    public Map<String, List<IpPwadmin>> getIpPwadminMap() {
        return IpPwadminMap;
    }

    public void setIpPwadminMap(Map<String, List<IpPwadmin>> ipPwadminMap) {
        IpPwadminMap = ipPwadminMap;
    }

    public Map<String, List<SnPwadmin>> getSnPwadminMap() {
        return SnPwadminMap;
    }

    public void setSnPwadminMap(Map<String, List<SnPwadmin>> snPwadminMap) {
        SnPwadminMap = snPwadminMap;
    }

    public Map<String, List<SpcPwadmin>> getSpcPwadminMap() {
        return SpcPwadminMap;
    }

    public void setSpcPwadminMap(Map<String, List<SpcPwadmin>> spcPwadminMap) {
        SpcPwadminMap = spcPwadminMap;
    }

    public Map<String, List<GtPwadmin>> getGtPwadminMap() {
        return GtPwadminMap;
    }

    public void setGtPwadminMap(Map<String, List<GtPwadmin>> gtPwadminMap) {
        GtPwadminMap = gtPwadminMap;
    }

    public Map<String, List<SfePwadmin>> getSfePwadminMap() {
        return SfePwadminMap;
    }

    public void setSfePwadminMap(Map<String, List<SfePwadmin>> sfePwadminMap) {
        SfePwadminMap = sfePwadminMap;
    }

    public Map<String, List<TcmPwadmin>> getTcmPwadminMap() {
        return TcmPwadminMap;
    }

    public void setTcmPwadminMap(Map<String, List<TcmPwadmin>> tcmPwadminMap) {
        TcmPwadminMap = tcmPwadminMap;
    }

    public Map<String, List<MdPwadmin>> getMdPwadminMap() {
        return MdPwadminMap;
    }

    public void setMdPwadminMap(Map<String, List<MdPwadmin>> mdPwadminMap) {
        MdPwadminMap = mdPwadminMap;
    }

    public Map<String, List<ApqPwadmin>> getApqPwadminMap() {
        return ApqPwadminMap;
    }

    public void setApqPwadminMap(Map<String, List<ApqPwadmin>> apqPwadminMap) {
        ApqPwadminMap = apqPwadminMap;
    }

    public Map<String, List<FmePwadmin>> getFmePwadminMap() {
        return FmePwadminMap;
    }

    public void setFmePwadminMap(Map<String, List<FmePwadmin>> fmePwadminMap) {
        FmePwadminMap = fmePwadminMap;
    }

    public Map<String, List<RskPwadmin>> getRskPwadminMap() {
        return RskPwadminMap;
    }

    public void setRskPwadminMap(Map<String, List<RskPwadmin>> rskPwadminMap) {
        RskPwadminMap = rskPwadminMap;
    }

    public Map<String, List<CmPwadmin>> getCmPwadminMap() {
        return CmPwadminMap;
    }

    public void setCmPwadminMap(Map<String, List<CmPwadmin>> cmPwadminMap) {
        CmPwadminMap = cmPwadminMap;
    }
}
