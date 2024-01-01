package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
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
import com.tiptech.tipqadatamodel.dto.AcMenuItemDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessRequestDTO;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.MenuItemAccessMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.MenuItemPwadminMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service(value = "AcMenuItemAccessMigrationService")
public class AcMenuItemAccessMigrationService extends BaseMigrationService {
    final String recordType = "Menu Item Access";

    @Autowired
    private SecurityDAO securityDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, List<String> businessUnitList) {
        boolean isSuccess = true;
        MenuItemAccessRequestDTO exportMenuItemAccessReqDTO = exportTracker.getRequestParams().getMenuItemAccessRequestDTO();

        try {
            String securityGroup = exportMenuItemAccessReqDTO.getSecurityGroup();
            List<AcMenuItemDTO> acMenuItemDTOList = getMenuItemAccessList(securityGroup, businessUnitList, exportMenuItemAccessReqDTO.getModuleType(),
                    exportMenuItemAccessReqDTO.getGtype(), exportMenuItemAccessReqDTO.getStockRoom());


            mergeCommonMenuItemForEachBu(acMenuItemDTOList, securityGroup, businessUnitList);
            Map<String, List<AcMenuItemDTO>> menuItemAccessMap = ListUtils.groupList(acMenuItemDTOList, AcMenuItemDTO::getParentRecordBusinessUnitKey);
            MenuItemPwadminMigrationDTO menuItemPwadminExportDTO = getAccessControlModuleData(exportMenuItemAccessReqDTO, businessUnitList);

            for (Map.Entry<String, List<AcMenuItemDTO>> menuItemAccessEntry : menuItemAccessMap.entrySet()) {
                MenuItemAccessMigrationDTO migrationDTO = new MenuItemAccessMigrationDTO();
                List<AcMenuItemDTO> acMenuItemDTOs = menuItemAccessEntry.getValue();
                if (acMenuItemDTOs.isEmpty()) {
                    continue;
                }
                AcSecurityGroup securityGroupRecord = securityDAO.getSecurityGroup(securityGroup, acMenuItemDTOs.get(0).getBusinessUnit());
                if (securityGroupRecord == null) {
                    continue;
                }
                migrationDTO.setMenuItemsAccessList(acMenuItemDTOs);
                migrationDTO.setSecurityGroupDescription(securityGroupRecord.getSecurityDesc());
                String pwadminKey = acMenuItemDTOs.get(0).getSecurityGroup() + "-" + acMenuItemDTOs.get(0).getBusinessUnit();
                String gtPwadminKey = acMenuItemDTOs.get(0).getAcGtsn() + "-" + acMenuItemDTOs.get(0).getBusinessUnit();
                getPwadminModuleDataForMigrationDto(migrationDTO, pwadminKey, gtPwadminKey, menuItemPwadminExportDTO);
                resultantMigrationDTO.getMenuItemAccessMigrationDTOList().add(migrationDTO);
                exportTracker.logExportSuccess(recordType, pwadminKey + "-" + acMenuItemDTOs.get(0).getModuleType() + "-" + acMenuItemDTOs.get(0).getAcGtsn());
            }
        } catch (Exception ex) {
            exportTracker.logExportFailure(recordType, "No Record Details", ex);
            throw ex;
        }
        return isSuccess;
    }

    private MenuItemPwadminMigrationDTO getAccessControlModuleData(MenuItemAccessRequestDTO request, List<String> businessUnitList) {
        MenuItemPwadminMigrationDTO response = new MenuItemPwadminMigrationDTO();
        switch (request.getModuleType()) {
            case "AC":
                List<AcPwadmin> acPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, AcPwadmin.class);
                response.setAcPwadminMap(ListUtils.groupList(acPwadminList, AcPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "NC":
                List<NcPwadmin> ncPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, NcPwadmin.class);
                response.setNcPwadminMap(ListUtils.groupList(ncPwadminList, NcPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "RI":
                List<RiPwadmin> riPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, RiPwadmin.class);
                response.setRiPwadminMap(ListUtils.groupList(riPwadminList, RiPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "CA":
                List<CaPwadmin> caPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, CaPwadmin.class);
                response.setCaPwadminMap(ListUtils.groupList(caPwadminList, CaPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "CH":
                List<ChPwadmin> chPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, ChPwadmin.class);
                response.setChPwadminMap(ListUtils.groupList(chPwadminList, ChPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "AM":
                List<AmPwadmin> amPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, AmPwadmin.class);
                response.setAmPwadminMap(ListUtils.groupList(amPwadminList, AmPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "DM":
                List<DmPwadmin> dmPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, DmPwadmin.class);
                response.setDmPwadminMap(ListUtils.groupList(dmPwadminList, DmPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "SR":
                List<SrPwadmin> srPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, SrPwadmin.class);
                response.setSrPwadminMap(ListUtils.groupList(srPwadminList, SrPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "TM":
                List<TmPwadmin> tmPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, TmPwadmin.class);
                response.setTmPwadminMap(ListUtils.groupList(tmPwadminList, TmPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "IP":
                List<IpPwadmin> ipPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, IpPwadmin.class);
                response.setIpPwadminMap(ListUtils.groupList(ipPwadminList, IpPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "SN":
                List<SnPwadmin> snPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, SnPwadmin.class);
                response.setSnPwadminMap(ListUtils.groupList(snPwadminList, SnPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "SPC":
                List<SpcPwadmin> spcPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, SpcPwadmin.class);
                response.setSpcPwadminMap(ListUtils.groupList(spcPwadminList, SpcPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "GT":
                List<GtPwadmin> gtPwadminList = securityDAO.getGtPwadminList(request.getSecurityGroup(), request.getGtype(), request.getStockRoom(), businessUnitList);
                response.setGtPwadminMap(ListUtils.groupList(gtPwadminList, GtPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "SFE":
                List<SfePwadmin> sfePwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, SfePwadmin.class);
                response.setSfePwadminMap(ListUtils.groupList(sfePwadminList, SfePwadmin::getParentRecordBusinessUnitKey));
                break;
            case "TCM":
                List<TcmPwadmin> tcmPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, TcmPwadmin.class);
                response.setTcmPwadminMap(ListUtils.groupList(tcmPwadminList, TcmPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "MD":
                List<MdPwadmin> mdPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, MdPwadmin.class);
                response.setMdPwadminMap(ListUtils.groupList(mdPwadminList, MdPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "APQ":
                List<ApqPwadmin> apqPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, ApqPwadmin.class);
                response.setApqPwadminMap(ListUtils.groupList(apqPwadminList, ApqPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "FME":
                List<FmePwadmin> fmePwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, FmePwadmin.class);
                response.setFmePwadminMap(ListUtils.groupList(fmePwadminList, FmePwadmin::getParentRecordBusinessUnitKey));
                break;
            case "RSK":
                List<RskPwadmin> rskPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, RskPwadmin.class);
                response.setRskPwadminMap(ListUtils.groupList(rskPwadminList, RskPwadmin::getParentRecordBusinessUnitKey));
                break;
            case "CM":
                List<CmPwadmin> cmPwadminList = securityDAO.getPwadminModuleData(request.getSecurityGroup(), businessUnitList, CmPwadmin.class);
                response.setCmPwadminMap(ListUtils.groupList(cmPwadminList, CmPwadmin::getParentRecordBusinessUnitKey));
                break;
            default:
                break;
        }
        return response;
    }

    private void getPwadminModuleDataForMigrationDto(MenuItemAccessMigrationDTO migrationDTO, String pwadminKey, String gtPwadminKey, MenuItemPwadminMigrationDTO menuItemPwadminExportDTO) {
        migrationDTO.setAcPwadminList(menuItemPwadminExportDTO.getAcPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setNcPwadminList(menuItemPwadminExportDTO.getNcPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setRiPwadminList(menuItemPwadminExportDTO.getRiPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setCaPwadminList(menuItemPwadminExportDTO.getCaPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setChPwadminList(menuItemPwadminExportDTO.getChPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setAmPwadminList(menuItemPwadminExportDTO.getAmPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setDmPwadminList(menuItemPwadminExportDTO.getDmPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setSrPwadminList(menuItemPwadminExportDTO.getSrPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setTmPwadminList(menuItemPwadminExportDTO.getTmPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setIpPwadminList(menuItemPwadminExportDTO.getIpPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setSnPwadminList(menuItemPwadminExportDTO.getSnPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setSpcPwadminList(menuItemPwadminExportDTO.getSpcPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setGtPwadminList(menuItemPwadminExportDTO.getGtPwadminMap().getOrDefault(gtPwadminKey, null));
        migrationDTO.setSfePwadminList(menuItemPwadminExportDTO.getSfePwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setTcmPwadminList(menuItemPwadminExportDTO.getTcmPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setMdPwadminList(menuItemPwadminExportDTO.getMdPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setApqPwadminList(menuItemPwadminExportDTO.getApqPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setFmePwadminList(menuItemPwadminExportDTO.getFmePwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setRskPwadminList(menuItemPwadminExportDTO.getRskPwadminMap().getOrDefault(pwadminKey, null));
        migrationDTO.setCmPwadminList(menuItemPwadminExportDTO.getCmPwadminMap().getOrDefault(pwadminKey, null));
    }

    private void mergeCommonMenuItemForEachBu(List<AcMenuItemDTO> acMenuItemDTOList, String securityGroup, List<String> businessUnitList) {
        /**
         * AC Menu Web rows are only Module specific, populating the common menu items for each business unit
         *
         */
        List<AcMenuItemDTO> commonMenuItemDTOList = acMenuItemDTOList.stream()
                .filter(item -> StringHelper.isNullorEmpty(item.getBusinessUnit()))
                .toList();
        acMenuItemDTOList.removeIf(item -> StringHelper.isNullorEmpty(item.getBusinessUnit()));


        for (String businessUnit : businessUnitList) {
            for (AcMenuItemDTO commonMenuItemDTO : commonMenuItemDTOList) {
                AcMenuItemDTO acMenuItemDTO = new AcMenuItemDTO();
                PropertyHelper.copyProperties(commonMenuItemDTO, acMenuItemDTO);
                acMenuItemDTO.setBusinessUnit(businessUnit);
                acMenuItemDTO.setSecurityGroup(securityGroup);
                acMenuItemDTOList.add(acMenuItemDTO);
            }
        }
    }

    private List<AcMenuItemDTO> getMenuItemAccessList(String securityGroup, List<String> businessUnitList, String moduleType, String gtype, String stockRoom) {
        return "GT".equals(moduleType) ? securityDAO.getGtMenuItemAccessList(securityGroup, businessUnitList, gtype, stockRoom) :
                securityDAO.getMenuItemAccessList(securityGroup, businessUnitList, moduleType, null);
    }
}
