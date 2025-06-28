// LINT_TAG 2419D766E60302FD46960D6BC96BAB4986CCFFD8E5750CC4561A8BB70461AEE4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcItemMasterUiConfig;
import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroupExt;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;

import com.tiptech.tipqadatamodel.dto.AcMenuItemDTO;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.GridConfigAccessDTO;
import com.tiptech.tipqadatamodel.dto.GtAllowPairDTO;
import com.tiptech.tipqadatamodel.dto.MenuAccessDataDTO;
import com.tiptech.tipqadatamodel.dto.MenuGtAccessDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessSaveDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.SecGroupLoginRelDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.NoResultException;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Repository(value = "SecurityDAO")
@Transactional
public class SecurityDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( SecurityDAO.class );
    
    @Autowired
    AccessControlDAO accessControlDAO;

    public List<SnPwadmin> getSnPwadminList(List securityGroupList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroupList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<SnPwadmin> snPwadminList = queryList(SnPwadmin.class, conditions, session);
        return snPwadminList;
    }

    public SnPwadmin getSnPwadmin(List securityGroupList, String businessUnit) throws Exception {
        List<SnPwadmin> SnPwadminList = getSnPwadminList(securityGroupList, businessUnit);
        SnPwadmin consolidatedAdmin = PropertyHelper.consolidateSecurityProperties(SnPwadminList, SnPwadmin.class);
        return consolidatedAdmin;
    }

    public List<IpPwadmin> getIpPwadminList(List securityGroupList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroupList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<IpPwadmin> IpPwadminList = queryList(IpPwadmin.class, conditions, session);
        return IpPwadminList;
    }

    public IpPwadmin getIpPwadmin(List securityGroupList, String businessUnit) throws Exception {
        List<IpPwadmin> IpPwadminList = getIpPwadminList(securityGroupList, businessUnit);
        IpPwadmin consolidatedAdmin = PropertyHelper.consolidateSecurityProperties(IpPwadminList, IpPwadmin.class);
        return consolidatedAdmin;
    }
    
    public <T> List<T> getPwadmin(Session session, String secGroup, String busUnit, Class<T> classType) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<T> criteria = builder.createQuery(classType);
        Root<T> root = criteria.from(classType);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("securityGroup"), secGroup));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<T> result = session.createQuery(criteria).getResultList();
        
        return result;
    }

    //Returns generic object of any module's Pwadmin record
    public <T> T getPwadmin(List securityGroupList, String businessUnit, Class<T> classType) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return getPwadmin(session, securityGroupList, businessUnit, classType);
    }

    public <T> T getPwadmin(Session session, List securityGroupList, String businessUnit, Class<T> classType) throws Exception {
        List<T> pwAdminObjList = new ArrayList<>();
        if(securityGroupList != null && !securityGroupList.isEmpty()) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroupList));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            pwAdminObjList = queryList(classType, conditions, session);
        }
        T consolidatedAdmin = PropertyHelper.consolidateSecurityProperties(pwAdminObjList, classType);
        return consolidatedAdmin;
    }

    public List<Long> getAcGtsnList(Session session, String businessUnit, String gtype, String stockRoom, List<String> securityGroupList) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT AC_GTSN FROM AC_GT_ACCESS \n");
        sql.append("WHERE AC_GT_ACCESS.GTYPE = :gtype \n");
        sql.append("AND AC_GT_ACCESS.STOCK_ROOM = :stockRoom \n");
        sql.append("AND AC_GT_ACCESS.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND AC_GT_ACCESS.SECURITY_GROUP IN ( :groups ) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("gtype", gtype);
        query.setParameter("stockRoom", stockRoom);
        query.setParameter("busUnit", businessUnit);
        query.setParameterList("groups", securityGroupList);

        List<Long> acGtsnList = new ArrayList<>();
        List<BigDecimal> tlist = (List<BigDecimal>) query.list();
        if (tlist != null) {
            for (BigDecimal bd : tlist) {
                acGtsnList.add(bd.longValueExact());
            }
        }

        return acGtsnList;
    }

    public GtPwadmin getGtPwadmin(Session session, String businessUnit, String gtype, String stockRoom, List securityGroupList) throws Exception {
        List<Long> acGtsnList = getAcGtsnList(session, businessUnit, gtype, stockRoom, securityGroupList);

        if (acGtsnList.isEmpty()) {
            return null;
        }

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtPwadmin> criteria = builder.createQuery(GtPwadmin.class);
        Root<GtPwadmin> root = criteria.from(GtPwadmin.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.in(root.get("acGtsn")).value(acGtsnList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GtPwadmin> pwList = session.createQuery(criteria).getResultList();

        GtPwadmin consolidatedAdmin = PropertyHelper.consolidateSecurityProperties(pwList, GtPwadmin.class);
        return consolidatedAdmin;
    }
    
    public List<GtPwadmin> getGtPwadminList(Session session, String businessUnit, String secGroup) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT GT_PWADMIN.* \n");
        sql.append("FROM GT_PWADMIN \n");
        sql.append("INNER JOIN AC_GT_ACCESS on AC_GT_ACCESS.AC_GTSN = GT_PWADMIN.AC_GTSN AND AC_GT_ACCESS.BUSINESS_UNIT = GT_PWADMIN.BUSINESS_UNIT \n");
        sql.append("WHERE GT_PWADMIN.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND AC_GT_ACCESS.SECURITY_GROUP = :secGroup \n");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GtPwadmin.class);
        
        query.setParameter("busUnit", businessUnit);
        query.setParameter("secGroup", secGroup);
        
        List<GtPwadmin> result = query.list();
        if (result == null) {
            result = new ArrayList<>();
        }
        return result;
    }
    
    private AcSecurityGroupDTO secGroupDtoFromSecGroup(Session session, AcSecurityGroup secGrp) {
        AcSecurityGroupDTO dto = new AcSecurityGroupDTO();
        PropertyHelper.copyProperties(secGrp, dto);
        AcSecurityGroupExt ext = secGrp.getAcSecurityGroupExt();
        if(ext == null) {
            ext = new AcSecurityGroupExt();
            secGrp.setAcSecurityGroupExt(ext);
            ext.setAcSecurityGroup(secGrp);
            session.saveOrUpdate(secGrp);
        }
        String[] ignoreProperties = { "acSecurityGroupPk" };
        PropertyHelper.copyProperties(secGrp, dto, ignoreProperties);
        PropertyHelper.copyProperties(ext, dto, ignoreProperties);
        return dto;
    }

    public List<AcSecurityGroupDTO> getSecurityGroups(String loginId, String businessUnit) {

        StringBuilder sb = new StringBuilder(2000);
        sb.append(" select asg.AC_SECURITY_GROUP_PK,asg.SECURITY_GROUP,asg.BUSINESS_UNIT,asg.SECURITY_DESC,asg.ITAR_ALLOW_FIND_PART_FORM,");
        sb.append("asg.ITAR_ALLOW_FIND_PROCESS_FORM,asg.ALLOW_DASHBOARD_CONFIG,asg.ALLOW_PROPRIETARY_ATTACHMENTS,asg.ALLOW_DENY_CA_TYPE,");
        sb.append("asg.ALLOW_DENY_CH_TYPE,asg.ALLOW_DENY_DM_TYPE,asg.ALLOW_DENY_NC_TYPE,asg.ALLOW_DENY_AM_TYPE,");
        sb.append("asg.ALLOW_DENY_SPR_TYPE,asg.ALLOW_ENTERPRISE_ID_CHANGE,asg.ALLOW_TO_REPRINT_SERIALNUM,asg.ENABLE_PART_CONTROL,");
        sb.append("asg.ALLOW_PART_HOLD_RELEASE,asg.ALLOW_COMB_ACCESS_TO_TOOLTYPES,asg.R_STATUS,asg.ALLOW_WO_CLOSE_VERIFICATION,");
        sb.append("asg.ALLOW_AM_USE_CRITERIA_STATUS,asg.ALLOW_GT_USE_CRITERIA_STATUS,asg.ALLOW_IP_USE_CRITERIA_STATUS,asg.ALLOW_RI_USE_CRITERIA_STATUS,");
//        sb.append("asg.RESTRICT_ACCESS_AUDIT_TRAIL,asg.RESTRICT_ACCESS_LABEL_PRINT,");
        sb.append("asg.ALLOW_VIEW_ARCHIVE,asg.ALLOW_QUERY_LBU_CODE_MAINT,asg.ALLOW_MODIFY_ALT_OPERATION,asg.LIMIT_USER_TO_CURR_OP ");
        sb.append(" from AC_ID_SECGRP_REL aisr ");
        sb.append(" join AC_SECURITY_GROUP asg on aisr.BUSINESS_UNIT = asg.BUSINESS_UNIT");
        sb.append("   and (aisr.SECURITY_GROUP = asg.SECURITY_GROUP) ");
        sb.append(" where (aisr.loginid = :LOGINID) ");
        sb.append("   and (aisr.business_unit = :BUSINESS_UNIT) ");
        sb.append("   and (asg.R_STATUS = 'A')");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(AcSecurityGroup.class);
        query.setParameter("LOGINID", loginId);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List<AcSecurityGroup> securityGroups = query.list();
        
        List<AcSecurityGroupDTO> resultList = new ArrayList<>();
        for (AcSecurityGroup secGrp : securityGroups ) {
            AcSecurityGroupDTO dto = this.secGroupDtoFromSecGroup(session, secGrp);
            resultList.add(dto);
        }
        

//        CriteriaBuilder builder = session.getCriteriaBuilder();
//        CriteriaQuery<AcSecurityGroup> criteria = builder.createQuery(AcSecurityGroup.class);
//
//        Root<AcSecurityGroup> root = criteria.from(AcSecurityGroup.class);
//
//        Join<AcSecurityGroup, AcIdSecgrpRel> tjoin = root.join("tjoin", JoinType.INNER);
//        tjoin.on(
//            builder.and(
//                builder.equal(tjoin.get("SECURITY_GROUP"), root.get("SECURITY_GROUP")),
//                builder.equal(tjoin.get("BUSINESS_UNIT"), root.get("BUSINESS_UNIT"))
//            )
//        );
//
//        final List<Predicate> predicates = new ArrayList<>();
//
//        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
//        predicates.add(builder.equal(root.get("RStatus"), "A"));
//        predicates.add(builder.equal(tjoin.get("loginid"), loginId));
//
//        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
//        
//        List<AcSecurityGroup> securityGroups = session.createQuery(criteria).getResultList();

        return resultList;
    }

    public List<AcSecurityGroupDTO> getSecurityGroups(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcSecurityGroup> criteria = builder.createQuery(AcSecurityGroup.class);
        Root<AcSecurityGroup> root = criteria.from(AcSecurityGroup.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        criteria.orderBy(builder.asc(root.get("securityGroup")));
        
        List<AcSecurityGroup> securityGroups = session.createQuery(criteria).getResultList();
        
        List<AcSecurityGroupDTO> resultList = new ArrayList<>();
        
        for(AcSecurityGroup secGrp : securityGroups ) {
            AcSecurityGroupDTO dto = this.secGroupDtoFromSecGroup(session, secGrp);
            resultList.add(dto);
        }
        
        return resultList;
    }

    public List<AcSecurityGroup> getSecurityGroupsByNames(List<String> securityGroups, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroups));
        List<AcSecurityGroup> acSecurityGroups = queryList(AcSecurityGroup.class, conditions, session);
        return acSecurityGroups;
    }

    public List<String> getAllModules() {
        return new ArrayList<>(Arrays.asList("GT", "CH", "DM", "SR", "PS", "AM", "IP", "CA",
                "NC", "RI", "SFE", "SN", "MD",
                "AC", "SPC", "TM","TCM", "APQ","RSK", "FME", "CM"));
    }

    /**
     * getMenuAccess retrieves all menu item access settings for all menu items
     * in the passed in business unit and list of security groups. The output
     * will not contain any menu item access that is not Edit "E" or View "V".
     * The output only contains menu items for Forms "F" and tabs "T" (form and
     * tab-level security)
     *
     * @param securityGroupList
     * @param businessUnit
     * @return MenuAccessDataDTO raw menu item access settings.
     */
    public MenuAccessDataDTO getMenuAccess(List securityGroupList, String businessUnit, List<String> modules, List<Long> gtsnGroup) {
        if (modules == null || modules.isEmpty()) {
            modules = getAllModules();
        }
        StringBuilder sb = new StringBuilder(2000);
        sb.append("SELECT MA.ACCESS_TYPE, MNU.MENU_ITEM, MA.MODULE_TYPE, MNU.PARENT_MENU_ID ");
        sb.append("FROM AC_MODULE_ACCESS MA, AC_MENU_WEB MNU ");
        sb.append("WHERE MA.MENU_ID = MNU.MENU_ID ");
        sb.append("AND MA.BUSINESS_UNIT = :BUSINESS_UNIT ");
        if (securityGroupList != null && !securityGroupList.isEmpty()) {
            sb.append("AND MA.SECURITY_GROUP IN (:SECURITYGROUP ) ");
        }
        sb.append("AND BUSINESS_UNIT = MA.BUSINESS_UNIT ");
        sb.append("AND MNU.MENU_TYPE in ('T','F') ");
        sb.append("AND (MA.ACCESS_TYPE in ('E','V')) ");
        //Add new modules as we go long in WEB
        sb.append("AND (MA.MODULE_TYPE in (:MODULES)) ");
        if (gtsnGroup != null && !gtsnGroup.isEmpty()) {
            sb.append("AND MA.AC_GTSN in (:GTSN) ");
            sb.append("AND (MA.AC_MODULE_ACCESS_PK NOT IN ( ");
            sb.append("SELECT AC_MODULE_ACCESS.AC_MODULE_ACCESS_PK FROM AC_MODULE_ACCESS ");
            sb.append("LEFT JOIN AC_GT_ACCESS ON AC_MODULE_ACCESS.AC_GTSN = AC_GT_ACCESS.AC_GTSN AND AC_MODULE_ACCESS.BUSINESS_UNIT = AC_GT_ACCESS.BUSINESS_UNIT AND AC_MODULE_ACCESS.SECURITY_GROUP = AC_GT_ACCESS.SECURITY_GROUP ");
            sb.append("WHERE AC_MODULE_ACCESS.MODULE_TYPE = 'GT' AND AC_GT_ACCESS.AC_GTSN IS NULL ))");
        }
        sb.append("AND (MNU.MENU_ITEM IS NOT NULL) ");
        sb.append("ORDER BY MNU.MODULE_TYPE, MNU.MENU_ITEM ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if (securityGroupList != null && !securityGroupList.isEmpty()) {
            query.setParameterList("SECURITYGROUP", securityGroupList);
        }
        query.setParameterList("MODULES", modules);
        if (gtsnGroup != null && !gtsnGroup.isEmpty()) {
            query.setParameterList("GTSN", gtsnGroup);
        }
        List menuAccessList = query.list();
        MenuAccessDataDTO menuAccessDataDTO = new MenuAccessDataDTO();
        List<MenuItemDTO> menuItemList = new ArrayList();

        for (Object o : menuAccessList) {
            Object j[] = (Object[]) o;
            MenuItemDTO menuItemDTO = new MenuItemDTO();
            menuItemDTO.setAccessType(String.valueOf(j[0]));
            menuItemDTO.setMenuItem((String) j[1]);
            menuItemDTO.setModuleType((String) j[2]);
            BigDecimal bd = ((BigDecimal) j[3]);
            menuItemDTO.setParentMenuId(bd.longValue());
            // TWJ-9437 -- uncomment below to print access control map.
//            System.out.println("TWJ-9437 DEBUG: " + menuItemDTO);
//            System.out.println(menuItemDTO.getModuleType() + menuItemDTO.getMenuItem() + menuItemDTO.getParentMenuId());
            menuItemList.add(menuItemDTO);
        }
        menuAccessDataDTO.setMenuItem(menuItemList);
        return menuAccessDataDTO;
    }

    public List<AcMenuItemDTO> getMenuItemAccessList(String securityGroup, String businessUnit,
                                                     String moduleType, Long acGtsn) {
        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        return getMenuItemAccessList(securityGroup, buList, moduleType, acGtsn);
    }

    public List<AcMenuItemDTO> getMenuItemAccessList(String securityGroup, List<String> businessUnitList,
            String moduleType, Long acGtsn) {
        StringBuilder sb = getMenuItemAccessListSqlQuery(moduleType, true);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("SECURITYGROUP", securityGroup);
        query.setParameterList("BUSINESS_UNIT", businessUnitList);
        query.setParameter("MODULE_TYPE", moduleType);

        if ("GT".equals(moduleType)) {
            query.setParameter("AC_GTSN", acGtsn);
        }

        List<Object[]> menuAccessList = query.list();
        List<AcMenuItemDTO> menuItemList = new ArrayList();

        for (Object o : menuAccessList) {
            Object row[] = (Object[]) o;
            AcMenuItemDTO menuItemDTO = new AcMenuItemDTO(row);
            System.out.println("Menu Item DTO Strings for TWJ-9437 are : " + menuItemDTO);
            menuItemList.add(menuItemDTO);
        }
        return menuItemList;
    }

    public List<MenuItemAccessSaveDTO> saveOrUpdateModuleAccess(List<AcModuleAccess> acModuleAccessList) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        List<MenuItemAccessSaveDTO> menuItemChanges = new ArrayList<>();
        List<AcModuleAccess> newRecordsInsertedToDb = new ArrayList<>();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            for (AcModuleAccess acModuleAccess : acModuleAccessList) {
                if (acModuleAccess.getAcModuleAccessPk() == 0) {
                    session.save(acModuleAccess);
                    newRecordsInsertedToDb.add(acModuleAccess);
                } else {
                    session.update(acModuleAccess);
                    MenuItemAccessSaveDTO newMenuItem = new MenuItemAccessSaveDTO();
                    newMenuItem.setAcModuleAccessPk(acModuleAccess.getAcModuleAccessPk());
                    newMenuItem.setAccessType(acModuleAccess.getAccessType());
                    newMenuItem.setBusinessUnit(acModuleAccess.getBusinessUnit());
                    newMenuItem.setMenuId(acModuleAccess.getMenuId());
                    menuItemChanges.add(newMenuItem);
                }
            }
            transaction.commit();
            session.close();
            if(!newRecordsInsertedToDb.isEmpty()) {
                menuItemChanges.addAll(readAndUpdatePKForRecordsInDB(newRecordsInsertedToDb));
            }
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }

        return menuItemChanges;
    }
    
    public Object saveObjectInDb(Object object) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.save(object);
                
            transaction.commit();
            session.close();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }

        return object;
    }

    private List<MenuItemAccessSaveDTO> readAndUpdatePKForRecordsInDB(List<AcModuleAccess> newRecordsInsertedToDb) {
        List<MenuItemAccessSaveDTO> menuItemChanges = new ArrayList<>();
        for(AcModuleAccess newAcRecord : newRecordsInsertedToDb) {
            AcModuleAccess recordInDb = getMenuItemAccessAlreadyExistInDB(
                    newAcRecord.getSecurityGroup(), 
                    newAcRecord.getModuleType(), 
                    newAcRecord.getAcGtsn(), 
                    newAcRecord.getMenuId(), 
                    newAcRecord.getBusinessUnit());
            
            MenuItemAccessSaveDTO newMenuItem = new MenuItemAccessSaveDTO();
            newMenuItem.setAcModuleAccessPk(recordInDb.getAcModuleAccessPk());
            newMenuItem.setAccessType(recordInDb.getAccessType());
            newMenuItem.setBusinessUnit(recordInDb.getBusinessUnit());
            newMenuItem.setMenuId(recordInDb.getMenuId());
            
            menuItemChanges.add(newMenuItem);
        }
        return menuItemChanges;
    }
    /**
     * Method that just checks if the menu item access record already exists in the database
     * and if so returns the record else null - so we dont violate the unique constraints.
     * 
     * @param securityGroup
     * @param moduleType
     * @param acGTSN
     * @param menuId
     * @param accessType
     * @param businessUnit
     * @return 
     */
    private AcModuleAccess getMenuItemAccessAlreadyExistInDB(
            String securityGroup, 
            String moduleType, 
            long acGTSN, 
            long menuId,
            //String accessType,
            String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        AcModuleAccess dbRecord = null;
        try {
                CriteriaBuilder builder = session.getCriteriaBuilder();
                CriteriaQuery<AcModuleAccess> criteria = builder.createQuery(AcModuleAccess.class);
                Root<AcModuleAccess> root = criteria.from(AcModuleAccess.class);
                criteria.select(root).where(
                    builder.equal(root.get("securityGroup"), securityGroup),
                    builder.equal(root.get("moduleType"), moduleType),
                    builder.equal(root.get("acGtsn"), acGTSN),
                    builder.equal(root.get("menuId"), menuId),
                    builder.equal(root.get("businessUnit"), businessUnit));
                
                dbRecord = session.createQuery(criteria).getSingleResult();
                
               
            } catch (NoResultException e) {
                
            } catch (Exception ex) {
                logger.error("unable to fetch ACModuleAccess Record: " + securityGroup);
                logger.error("Unable to fetch ACModuleAccess Record from the database. ", ex);
            }
        return dbRecord;
    }
    
    public List<AcIdSupplierRel> getAcidSupplierRel(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        List acIdSupplierRel = queryList(AcIdSupplierRel.class, conditions, session);
        return acIdSupplierRel;
    }

    //# Module Setup Methods Starts
    public AcPwadmin getAccessControlModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        AcPwadmin acPwadmin = querySingle(session, AcPwadmin.class, conditions);
        return acPwadmin;
    }

    public boolean saveOrUpdateAccessControlModule(AcPwadmin acPwAdmin) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.update(acPwAdmin);
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }

            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public boolean saveOrUpdateRiskManagementModule(RskPwadmin rskPwAdmin) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.update(rskPwAdmin);
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }

            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public NcPwadmin getNonConformanceModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        NcPwadmin ncPwadmin = querySingle(session, NcPwadmin.class, conditions);
        return ncPwadmin;
    }

    public RiPwadmin getReceivingInspectionModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPwadmin> criteria = builder.createQuery(RiPwadmin.class);
        Root<RiPwadmin> root = criteria.from(RiPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        RiPwadmin riPwadmin = (RiPwadmin) session.createQuery(criteria).uniqueResult();

        return riPwadmin;
    }

    public CaPwadmin getCorrectiveActionModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaPwadmin> criteria = builder.createQuery(CaPwadmin.class);
        Root<CaPwadmin> root = criteria.from(CaPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (CaPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public ChPwadmin getComplaintHandlingModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChPwadmin> criteria = builder.createQuery(ChPwadmin.class);
        Root<ChPwadmin> root = criteria.from(ChPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (ChPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public AmPwadmin getAuditManagementModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmPwadmin> criteria = builder.createQuery(AmPwadmin.class);
        Root<AmPwadmin> root = criteria.from(AmPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (AmPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public TmPwadmin getTrainingManagementModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmPwadmin> criteria = builder.createQuery(TmPwadmin.class);
        Root<TmPwadmin> root = criteria.from(TmPwadmin.class);
        criteria.select(root).where(
                builder.equal(root.get("securityGroup"), securityGroup),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        TmPwadmin tmPwadmin = (TmPwadmin) session.createQuery(criteria).uniqueResult();
        return tmPwadmin;
    }

    public DmPwadmin getDocumentManagementModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmPwadmin> criteria = builder.createQuery(DmPwadmin.class);
        Root<DmPwadmin> root = criteria.from(DmPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (DmPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public IpPwadmin getInProcessInspectionModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpPwadmin> criteria = builder.createQuery(IpPwadmin.class);
        Root<IpPwadmin> root = criteria.from(IpPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (IpPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public SrPwadmin getSupplierRatingModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrPwadmin> criteria = builder.createQuery(SrPwadmin.class);
        Root<SrPwadmin> root = criteria.from(SrPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (SrPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public SpcPwadmin getStatisticalProcessControlModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcPwadmin> criteria = builder.createQuery(SpcPwadmin.class);
        Root<SpcPwadmin> root = criteria.from(SpcPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (SpcPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public SfePwadmin getShopFloorExecutionModuleData(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SfePwadmin> criteria = builder.createQuery(SfePwadmin.class);
        Root<SfePwadmin> root = criteria.from(SfePwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (SfePwadmin) session.createQuery(criteria).uniqueResult();
    }

    public List<MenuGtAccessDTO> getMenuGtAccessList(String securityGroup, String businessUnit) {
        StringBuilder sb = new StringBuilder(2000);
        sb.append("SELECT AGA.SECURITY_GROUP, AGA.BUSINESS_UNIT,");
        sb.append(" AGA.GTYPE, AGA.STOCK_ROOM, AGA.AC_GTSN,");
        sb.append(" GSR.STOCK_ROOM_DESC, GT.GTYPE_DESC");
        sb.append(" FROM AC_GT_ACCESS AGA");
        sb.append(" LEFT JOIN GT_STOCK_ROOM GSR ON AGA.STOCK_ROOM = GSR.STOCK_ROOM");
        sb.append(" AND AGA.BUSINESS_UNIT = GSR.BUSINESS_UNIT ");
        sb.append(" LEFT JOIN GT_TYPE GT ON AGA.GTYPE = GT.GTYPE");
        sb.append(" AND AGA.BUSINESS_UNIT = GT.BUSINESS_UNIT");
        sb.append(" WHERE AGA.SECURITY_GROUP = :SECURITYGROUP AND AGA.BUSINESS_UNIT = :BUSINESS_UNIT");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("SECURITYGROUP", securityGroup);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> dbList = query.list();
        List<MenuGtAccessDTO> menuGtAccessList = new ArrayList();
        for (Object o : dbList) {
            Object row[] = (Object[]) o;
            MenuGtAccessDTO dto = new MenuGtAccessDTO();
            dto.setSecurityGroup((String) row[0]);
            dto.setBusinessUnit((String) row[1]);
            dto.setGtype((String) row[2]);
            dto.setStockRoom((String) row[3]);
            Long acGtsn = ((BigDecimal) row[4]).longValue();
            dto.setAcGtsn(acGtsn);
            dto.setStockRoomDesc((String) row[5]);
            dto.setGtypeDesc((String) row[6]);
            menuGtAccessList.add(dto);
        }
        return menuGtAccessList;
    }

    public GtPwadmin getGageAndToolModuleData(Long acGtsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtPwadmin> criteria = builder.createQuery(GtPwadmin.class);
        Root<GtPwadmin> root = criteria.from(GtPwadmin.class);
        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("acGtsn"), acGtsn));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (GtPwadmin) session.createQuery(criteria).uniqueResult();
    }

    public List<GtPwadmin> getGtPwadminList (String businessUnit, List<String> secGroupList){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtPwadmin> criteriaQuery = builder.createQuery(GtPwadmin.class);
        Root<GtPwadmin> root = criteriaQuery.from(GtPwadmin.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
        Root<AcGtAccess> subRoot = subquery.from(AcGtAccess.class);
        predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        predicates.add(builder.in(subRoot.get("securityGroup")).value(secGroupList));
        subquery.select(subRoot.get("acGtsn"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .groupBy(subRoot.get("acGtsn"));

        predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("acGtsn")).value(subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GtPwadmin> gtPwadminList = session.createQuery(criteriaQuery).getResultList();
        return gtPwadminList;
    }

    public List getAllowTypes(String businessUnit, List<String> businessUnitList, List<String> securityGroupList, String typeField, String typeSecurityTable, String allowDenyField, String allowTypeField) {
        return getAllowTypes(businessUnit, businessUnitList, securityGroupList, typeField, typeSecurityTable, allowDenyField, allowTypeField, false);
    }

    //# Module Setup Methods Ends
    public List getAllowTypes(String businessUnit, List<String> businessUnitList, List<String> securityGroupList, String typeField, String typeSecurityTable, String allowDenyField, String allowTypeField, boolean fromExt) {
        StringBuilder businessUnitListStr = new StringBuilder();
        for (int i = 0; i < businessUnitList.size(); i++) {
            businessUnitListStr.append(" '").append(businessUnitList.get(i)).append("'");
            if (i < businessUnitList.size() - 1) {
                businessUnitListStr.append(",");
            }
        }
        StringBuilder sqlStr = new StringBuilder();
        sqlStr.append(" select distinct ").append(typeField).append(" \n");
        sqlStr.append(" from ").append(typeSecurityTable).append(" \n");
        sqlStr.append(" where BUSINESS_UNIT in (").append(businessUnitListStr).append(") \n");
        sqlStr.append(" and SECURITY_GROUP in ( \n");
        if (fromExt) {
            sqlStr.append("     select A.SECURITY_GROUP \n");
            sqlStr.append("     from AC_SECURITY_GROUP A \n");
            sqlStr.append("     LEFT JOIN AC_SECURITY_GROUP_EXT B ON A.AC_SECURITY_GROUP_PK = B.AC_SECURITY_GROUP_PK \n");
            sqlStr.append("     where (B.").append(allowDenyField).append(" = 'A') \n");
            sqlStr.append("     and ( \n");
            sqlStr.append("         (A.R_STATUS = 'A') \n");
            sqlStr.append("         and (A.BUSINESS_UNIT = :BUSINESS_UNIT) \n");
        } else {
            sqlStr.append("     select SECURITY_GROUP \n");
            sqlStr.append("     from AC_SECURITY_GROUP \n");
            sqlStr.append("     where (").append(allowDenyField).append(" = 'A') \n");
            sqlStr.append("     and ( \n");
            sqlStr.append("         (R_STATUS = 'A') \n");
            sqlStr.append("         and (BUSINESS_UNIT = :BUSINESS_UNIT) \n");
        }

        //Build up block of SQL based on securityGroupList:
        StringBuilder securityBlock = new StringBuilder();
        securityBlock.append("         and (");
        for (int i = 0; i < securityGroupList.size(); i++) {
            String securityGroup = securityGroupList.get(i);
            securityBlock.append(typeField).append(" in ( \n");
            securityBlock.append("          select ").append(typeField).append(" \n");
            securityBlock.append("          from ").append(typeSecurityTable).append(" \n");
            securityBlock.append("          where SECURITY_GROUP = '").append(securityGroup).append("' \n");
            securityBlock.append("          and (").append(allowTypeField).append("='T') \n");
            securityBlock.append("          and (BUSINESS_UNIT=:BUSINESS_UNIT))");
            if (i < (securityGroupList.size() - 1)) {
                securityBlock.append("      or ");
            }
        }
        securityBlock.append("))) \n");//Close block with ).
        //Add the block to end of sqlString.
        sqlStr.append(securityBlock);
        //Now we build the query from the query string.
        //logger.debug(sqlStr.toString());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sqlStr.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List allowTypes = query.list();
        return allowTypes;
    }

    public List getDenyTypes(String businessUnit, List<String> businessUnitList, List<String> securityGroupList, String typeField, String typeTable, String securityField, String securityTable, String allowField, String allowDenyField) {
        return getDenyTypes(businessUnit, businessUnitList, securityGroupList, typeField, typeTable, securityField, securityTable, allowField, allowDenyField, false);
    }

    public List getDenyTypes(String businessUnit, List<String> businessUnitList, List<String> securityGroupList, String typeField, String typeTable, String securityField, String securityTable, String allowField, String allowDenyField, boolean fromExt) {
        StringBuilder businessUnitListStr = new StringBuilder();
        for (int i = 0; i < businessUnitList.size(); i++) {
            businessUnitListStr.append(" '").append(businessUnitList.get(i)).append("'");
            if (i < (businessUnitList.size() - 1)) {
                businessUnitListStr.append(",");
            }
        }
        StringBuilder sqlStr = new StringBuilder();
        sqlStr.append("select distinct ").append(typeField).append("\n");
        sqlStr.append("from ").append(typeTable).append("\n");
        sqlStr.append("where BUSINESS_UNIT in (").append(businessUnitListStr).append(")\n");
        //Now build up block of SQL related to each security group:
        StringBuilder securityBlock = new StringBuilder();
        securityBlock.append("and (\n");
        for (int i = 0; i < securityGroupList.size(); i++) {
            String securityGroup = securityGroupList.get(i);
            securityBlock.append(typeField).append(" not in (\n");
            securityBlock.append(" select ").append(securityField).append("\n");
            securityBlock.append(" from ").append(securityTable).append("\n");
            securityBlock.append(" where SECURITY_GROUP = '").append(securityGroup).append("'\n");
            securityBlock.append(" and (").append(allowField).append("= 'F')\n");
            securityBlock.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)\n");
            securityBlock.append(" and SECURITY_GROUP in (\n");
            if (fromExt) {
                securityBlock.append("     select B.SECURITY_GROUP\n");
                securityBlock.append("     from AC_SECURITY_GROUP B\n");
                securityBlock.append("     LEFT JOIN AC_SECURITY_GROUP_EXT A ON A.AC_SECURITY_GROUP_PK = B.AC_SECURITY_GROUP_PK\n");
                securityBlock.append("     where (A.").append(allowDenyField).append("='D')\n");
                securityBlock.append("     and (B.BUSINESS_UNIT = :BUSINESS_UNIT)))\n");
                securityBlock.append("     and 'D' in (\n");
                securityBlock.append("         select A.").append(allowDenyField).append("\n");
                securityBlock.append("         from AC_SECURITY_GROUP_EXT A\n");
                securityBlock.append("         LEFT JOIN AC_SECURITY_GROUP B ON A.AC_SECURITY_GROUP_PK = B.AC_SECURITY_GROUP_PK\n");
                securityBlock.append("         where (B.SECURITY_GROUP = '").append(securityGroup).append("')\n");
                securityBlock.append("         and B.BUSINESS_UNIT = :BUSINESS_UNIT)");
            } else {
                securityBlock.append("     select SECURITY_GROUP\n");
                securityBlock.append("     from AC_SECURITY_GROUP\n");
                securityBlock.append("     where (").append(allowDenyField).append("='D')\n");
                securityBlock.append("     and (BUSINESS_UNIT = :BUSINESS_UNIT)))\n");
                securityBlock.append("     and 'D' in (\n");
                securityBlock.append("         select ").append(allowDenyField).append("\n");
                securityBlock.append("         from AC_SECURITY_GROUP\n");
                securityBlock.append("         where (SECURITY_GROUP = '").append(securityGroup).append("')\n");
                securityBlock.append("         and BUSINESS_UNIT = :BUSINESS_UNIT)");
            }
            if (i < securityGroupList.size() - 1) {
                securityBlock.append("      or ");
            }
            //TODO check if parens should match indent (they don't now)
        }
        securityBlock.append(") \n");//Close block with ).
        sqlStr.append(securityBlock);
        //logger.debug(sqlStr.toString());
        //Now we build the query from the query string.
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sqlStr.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List denyTypes = query.list();
        return denyTypes;
    }

    public List<String> getUserNCTypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userNCTypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_DENY_NC_TYPE", "ALLOW_VIEW");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE_CODE", "NC_TYPE_HIST", "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_VIEW", "ALLOW_DENY_NC_TYPE");
        temp.removeAll(userNCTypesViewList);//Remove duplicate entries.
        userNCTypesViewList.addAll(temp);//Join lists together.
        return userNCTypesViewList;
    }

    public List<String> getUserNCTypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userNCTypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_DENY_NC_TYPE", "ALLOW_CREATE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE_CODE", "NC_TYPE_HIST", "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_CREATE", "ALLOW_DENY_NC_TYPE");
        temp.removeAll(userNCTypesCreateList);//Remove duplicate entries.
        userNCTypesCreateList.addAll(temp);//Join lists together.
        return userNCTypesCreateList;
    }

    public List getUserNCTypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userNCTypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_DENY_NC_TYPE", "ALLOW_EDIT");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE_CODE", "NC_TYPE_HIST", "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_EDIT", "ALLOW_DENY_NC_TYPE");
        temp.removeAll(userNCTypesEditList);//Remove duplicate entries.
        userNCTypesEditList.addAll(temp);//Join lists together.
        return userNCTypesEditList;
    }

    public List getUserNCTypesClose(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userNCTypesCloseList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_DENY_NC_TYPE", "ALLOW_CLOSE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE_CODE", "NC_TYPE_HIST", "NC_TYPE", "G_SEC_TO_NC_TYPE", "ALLOW_CLOSE", "ALLOW_DENY_NC_TYPE");
        temp.removeAll(userNCTypesCloseList);//Remove duplicate entries.
        userNCTypesCloseList.addAll(temp);//Join lists together.
        return userNCTypesCloseList;
    }

    public List<String> getUserCHTypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCHTypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_DENY_CH_TYPE", "ALLOW_VIEW");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "CH_TYPE", "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_VIEW", "ALLOW_DENY_CH_TYPE");
        temp.removeAll(userCHTypesViewList);//Remove duplicate entries.
        userCHTypesViewList.addAll(temp);//Join lists together.
        return userCHTypesViewList;
    }

    public List<String> getUserCHTypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCHTypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_DENY_CH_TYPE", "ALLOW_CREATE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "CH_TYPE", "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_CREATE", "ALLOW_DENY_CH_TYPE");
        temp.removeAll(userCHTypesCreateList);//Remove duplicate entries.
        userCHTypesCreateList.addAll(temp);//Join lists together.
        return userCHTypesCreateList;
    }

    public List getUserCHTypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCHTypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_DENY_CH_TYPE", "ALLOW_EDIT");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "CH_TYPE", "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_EDIT", "ALLOW_DENY_CH_TYPE");
        temp.removeAll(userCHTypesEditList);//Remove duplicate entries.
        userCHTypesEditList.addAll(temp);//Join lists together.
        return userCHTypesEditList;
    }

    public List getUserCHTypesClose(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCHTypesCloseList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_DENY_CH_TYPE", "ALLOW_CLOSE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "CH_TYPE", "CH_TYPE", "CH_TYPE", "G_SEC_TO_CH_TYPE", "ALLOW_CLOSE", "ALLOW_DENY_CH_TYPE");
        temp.removeAll(userCHTypesCloseList);//Remove duplicate entries.
        userCHTypesCloseList.addAll(temp);//Join lists together.
        return userCHTypesCloseList;
    }

    public List getUserCATypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCATypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_DENY_CA_TYPE", "ALLOW_VIEW");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CA_TYPE_HIST", "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_VIEW", "ALLOW_DENY_CA_TYPE");
        temp.removeAll(userCATypesViewList);//Remove duplicate entries.
        userCATypesViewList.addAll(temp);//Join lists together.
        return userCATypesViewList;
    }

    public List getUserCATypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCATypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_DENY_CA_TYPE", "ALLOW_CREATE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CA_TYPE_HIST", "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_CREATE", "ALLOW_DENY_CA_TYPE");
        temp.removeAll(userCATypesCreateList);//Remove duplicate entries.
        userCATypesCreateList.addAll(temp);//Join lists together.
        return userCATypesCreateList;
    }

    public List getUserCATypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCATypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_DENY_CA_TYPE", "ALLOW_EDIT");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CA_TYPE_HIST", "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_EDIT", "ALLOW_DENY_CA_TYPE");
        temp.removeAll(userCATypesEditList);//Remove duplicate entries.
        userCATypesEditList.addAll(temp);//Join lists together.
        return userCATypesEditList;
    }

    public List getUserCATypesClose(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userCATypesCloseList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_DENY_CA_TYPE", "ALLOW_CLOSE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CA_TYPE_HIST", "CA_TYPE", "G_SEC_TO_CA_TYPE", "ALLOW_CLOSE", "ALLOW_DENY_CA_TYPE");
        temp.removeAll(userCATypesCloseList);//Remove duplicate entries.
        userCATypesCloseList.addAll(temp);//Join lists together.
        return userCATypesCloseList;
    }

    public List getUserDMTypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userDMTypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "DM_TYPE_CODE", "G_SEC_TO_DM_TYPE", "ALLOW_DENY_DM_TYPE", "ALLOW_VIEW");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "DM_TYPE_CODE", "DM_TYPE_HIST", "DM_TYPE_CODE", "G_SEC_TO_DM_TYPE", "ALLOW_VIEW", "ALLOW_DENY_DM_TYPE");
        temp.removeAll(userDMTypesViewList);//Remove duplicate entries.
        userDMTypesViewList.addAll(temp);//Join lists together.
        return userDMTypesViewList;
    }

    public List getUserDMTypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userDMTypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "DM_TYPE_CODE", "G_SEC_TO_DM_TYPE", "ALLOW_DENY_DM_TYPE", "ALLOW_CREATE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "DM_TYPE_CODE", "DM_TYPE_HIST", "DM_TYPE_CODE", "G_SEC_TO_DM_TYPE", "ALLOW_CREATE", "ALLOW_DENY_DM_TYPE");
        temp.removeAll(userDMTypesCreateList);//Remove duplicate entries.
        userDMTypesCreateList.addAll(temp);//Join lists together.
        return userDMTypesCreateList;
    }

    public List getUserDMTypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userDMTypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "DM_TYPE_CODE", "G_SEC_TO_DM_TYPE", "ALLOW_DENY_DM_TYPE", "ALLOW_EDIT");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "DM_TYPE_CODE", "DM_TYPE_HIST", "DM_TYPE_CODE", "G_SEC_TO_DM_TYPE", "ALLOW_EDIT", "ALLOW_DENY_DM_TYPE");
        temp.removeAll(userDMTypesEditList);//Remove duplicate entries.
        userDMTypesEditList.addAll(temp);//Join lists together.
        return userDMTypesEditList;
    }

    public List<String> getUserAMTypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAMTypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "AUDIT_TYPE_CODE", "G_SEC_TO_AM_TYPE", "ALLOW_DENY_AM_TYPE", "ALLOW_VIEW");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "AUDIT_TYPE_CODE", "AM_TYPE", "AUDIT_TYPE_CODE", "G_SEC_TO_AM_TYPE", "ALLOW_VIEW", "ALLOW_DENY_AM_TYPE");
        temp.removeAll(userAMTypesViewList);//Remove duplicate entries.
        userAMTypesViewList.addAll(temp);//Join lists together.
        return userAMTypesViewList;
    }

    public List<String> getUserAMTypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userNCTypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "AUDIT_TYPE_CODE", "G_SEC_TO_AM_TYPE", "ALLOW_DENY_AM_TYPE", "ALLOW_CREATE");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "AUDIT_TYPE_CODE", "AM_TYPE", "AUDIT_TYPE_CODE", "G_SEC_TO_AM_TYPE", "ALLOW_CREATE", "ALLOW_DENY_AM_TYPE");
        temp.removeAll(userNCTypesCreateList);//Remove duplicate entries.
        userNCTypesCreateList.addAll(temp);//Join lists together.
        return userNCTypesCreateList;
    }

    public List getUserAMTypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userNCTypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "AUDIT_TYPE_CODE", "G_SEC_TO_AM_TYPE", "ALLOW_DENY_AM_TYPE", "ALLOW_EDIT");
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "AUDIT_TYPE_CODE", "AM_TYPE", "AUDIT_TYPE_CODE", "G_SEC_TO_AM_TYPE", "ALLOW_EDIT", "ALLOW_DENY_AM_TYPE");
        temp.removeAll(userNCTypesEditList);//Remove duplicate entries.
        userNCTypesEditList.addAll(temp);//Join lists together.
        return userNCTypesEditList;
    }

    public List getUserAPQTypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_DENY_APQ_TYPE", "ALLOW_VIEW", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "APQ_TYPE_HIST", "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_VIEW", "ALLOW_DENY_APQ_TYPE", true);
        temp.removeAll(userAPQTypesViewList);
        userAPQTypesViewList.addAll(temp);
        return userAPQTypesViewList;
    }

    public List getUserAPQTypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_DENY_APQ_TYPE", "ALLOW_CREATE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "APQ_TYPE_HIST", "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_CREATE", "ALLOW_DENY_APQ_TYPE", true);
        temp.removeAll(userAPQTypesCreateList);
        userAPQTypesCreateList.addAll(temp);
        return userAPQTypesCreateList;
    }

    public List getUserAPQTypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_DENY_APQ_TYPE", "ALLOW_EDIT", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "APQ_TYPE_HIST", "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_EDIT", "ALLOW_DENY_APQ_TYPE", true);
        temp.removeAll(userAPQTypesEditList);
        userAPQTypesEditList.addAll(temp);
        return userAPQTypesEditList;
    }

    public List getUserAPQTypesClose(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesCloseList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_DENY_APQ_TYPE", "ALLOW_CLOSE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "APQ_TYPE_HIST", "APQ_TYPE", "G_SEC_TO_APQ_TYPE", "ALLOW_CLOSE", "ALLOW_DENY_APQ_TYPE", true);
        temp.removeAll(userAPQTypesCloseList);
        userAPQTypesCloseList.addAll(temp);
        return userAPQTypesCloseList;
    }

    //TODO




    public List getUserCMTypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_DENY_CM_TYPE", "ALLOW_VIEW", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CM_TYPE_HIST", "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_VIEW", "ALLOW_DENY_CM_TYPE", true);
        temp.removeAll(userAPQTypesViewList);
        userAPQTypesViewList.addAll(temp);
        return userAPQTypesViewList;
    }

    public List getUserCMTypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_DENY_CM_TYPE", "ALLOW_CREATE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CM_TYPE_HIST", "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_CREATE", "ALLOW_DENY_CM_TYPE", true);
        temp.removeAll(userAPQTypesCreateList);
        userAPQTypesCreateList.addAll(temp);
        return userAPQTypesCreateList;
    }

    public List getUserCMTypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_DENY_CM_TYPE", "ALLOW_EDIT", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CM_TYPE_HIST", "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_EDIT", "ALLOW_DENY_CM_TYPE", true);
        temp.removeAll(userAPQTypesEditList);
        userAPQTypesEditList.addAll(temp);
        return userAPQTypesEditList;
    }

    public List getUserCMTypesClose(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userAPQTypesCloseList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_DENY_CM_TYPE", "ALLOW_CLOSE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "CM_TYPE_HIST", "CM_TYPE", "G_SEC_TO_CM_TYPE", "ALLOW_CLOSE", "ALLOW_DENY_CM_TYPE", true);
        temp.removeAll(userAPQTypesCloseList);
        userAPQTypesCloseList.addAll(temp);
        return userAPQTypesCloseList;
    }


//    TODO

    public List getUserRSKTypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userRSKTypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_DENY_RSK_TYPE", "ALLOW_VIEW", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "RSK_TYPE_HIST", "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_VIEW", "ALLOW_DENY_RSK_TYPE", true);
        temp.removeAll(userRSKTypesViewList);
        userRSKTypesViewList.addAll(temp);
        return userRSKTypesViewList;
    }

    public List getUserRSKTypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userRSKTypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_DENY_RSK_TYPE", "ALLOW_CREATE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "RSK_TYPE_HIST", "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_CREATE", "ALLOW_DENY_RSK_TYPE", true);
        temp.removeAll(userRSKTypesCreateList);
        userRSKTypesCreateList.addAll(temp);
        return userRSKTypesCreateList;
    }

    public List getUserRSKTypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userRSKTypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_DENY_RSK_TYPE", "ALLOW_EDIT", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "RSK_TYPE_HIST", "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_EDIT", "ALLOW_DENY_RSK_TYPE", true);
        temp.removeAll(userRSKTypesEditList);
        userRSKTypesEditList.addAll(temp);
        return userRSKTypesEditList;
    }

    public List getUserRSKTypesClose(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userRSKTypesCloseList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_DENY_RSK_TYPE", "ALLOW_CLOSE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "RSK_TYPE_HIST", "RSK_TYPE", "G_SEC_TO_RSK_TYPE", "ALLOW_CLOSE", "ALLOW_DENY_RSK_TYPE", true);
        temp.removeAll(userRSKTypesCloseList);
        userRSKTypesCloseList.addAll(temp);
        return userRSKTypesCloseList;
    }


    public List getUserFMETypesView(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userFMETypesViewList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_DENY_FME_TYPE", "ALLOW_VIEW", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "FME_TYPE_HIST", "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_VIEW", "ALLOW_DENY_FME_TYPE", true);
        temp.removeAll(userFMETypesViewList);
        userFMETypesViewList.addAll(temp);
        return userFMETypesViewList;
    }

    public List getUserFMETypesCreate(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userFMETypesCreateList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_DENY_FME_TYPE", "ALLOW_CREATE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "FME_TYPE_HIST", "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_CREATE", "ALLOW_DENY_FME_TYPE", true);
        temp.removeAll(userFMETypesCreateList);
        userFMETypesCreateList.addAll(temp);
        return userFMETypesCreateList;
    }

    public List getUserFMETypesEdit(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userFMETypesEditList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_DENY_FME_TYPE", "ALLOW_EDIT", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "FME_TYPE_HIST", "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_EDIT", "ALLOW_DENY_FME_TYPE", true);
        temp.removeAll(userFMETypesEditList);
        userFMETypesEditList.addAll(temp);
        return userFMETypesEditList;
    }

    public List getUserFMETypesClose(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List<String> userFMETypesCloseList = getAllowTypes(businessUnit, businessUnitList, securityGroupList, "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_DENY_FME_TYPE", "ALLOW_CLOSE", true);
        List<String> temp = getDenyTypes(businessUnit, businessUnitList, securityGroupList, "TYPE", "FME_TYPE_HIST", "FME_TYPE", "G_SEC_TO_FME_TYPE", "ALLOW_CLOSE", "ALLOW_DENY_FME_TYPE", true);
        temp.removeAll(userFMETypesCloseList);
        userFMETypesCloseList.addAll(temp);
        return userFMETypesCloseList;
    }

    public List<GridConfigAccessDTO> getGridConfigPermission(String loginId, String businessUnit) {
        StringBuilder sb = new StringBuilder(2000);
        sb.append("select SECURITY_GROUP, ALLOW_MAINTAIN_PUBLIC_GRIDS from AC_ID_SECGRP_REL\n"
                + "  where BUSINESS_UNIT = :BUSINESS_UNIT \n"
                + "  AND LOGINID = :LOGINID");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("LOGINID", loginId);
        List<Object[]> queryResponse = query.list();
        List<GridConfigAccessDTO> response = new ArrayList<>();
        for (Object[] o : queryResponse) {
            GridConfigAccessDTO gridConfigAccess = new GridConfigAccessDTO();
            gridConfigAccess.setSecurityGroup((String) o[0]);
            gridConfigAccess.setAlllowMaintainPublicGrid(( String.valueOf(o[1])).equals("T") ? true : false);
            response.add(gridConfigAccess);
        }
        return response;
    }

    public AcSecurityGroup getSecurityGroup(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        AcSecurityGroup acSecurityGroup = querySingle(session, AcSecurityGroup.class, conditions);
        return acSecurityGroup;
    }

    public List<AcSecurityGroupDTO> getSecurityGroups(SecurityGroupFindFormRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcSecurityGroup> criteriaQuery = builder.createQuery(AcSecurityGroup.class);
        Root<AcSecurityGroup> root = criteriaQuery.from(AcSecurityGroup.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        predicates.add(builder.equal(root.get("RStatus"), ((request.getRStatus() != null && request.getRStatus().length() == 1) ?request.getRStatus() : "A")));
        if (!StringHelper.isNullorEmpty(request.getSecurityGroup())) {
            if (request.getSecurityGroup().contains("%") || request.getSecurityGroup().contains("_")) {
                predicates.add(builder.like(builder.lower(root.get("securityGroup")), request.getSecurityGroup().toLowerCase()));
            } else {
                predicates.add(builder.equal(builder.lower(root.get("securityGroup")), request.getSecurityGroup().toLowerCase()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getSecurityDesc())) {
            if (request.getSecurityDesc().contains("%") || request.getSecurityDesc().contains("_")) {
                predicates.add(builder.like(builder.lower(root.get("securityDesc")), request.getSecurityDesc().toLowerCase()));
            } else {
                predicates.add(builder.equal(builder.lower(root.get("securityDesc")), request.getSecurityDesc().toLowerCase()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getAllowCombAccessToTooltypes())) {
            predicates.add(builder.equal(root.get("allowCombAccessToTooltypes"), request.getAllowCombAccessToTooltypes()));
        }
        if (!StringHelper.isNullorEmpty(request.getItarAllowFindPartForm())) {
            predicates.add(builder.equal(root.get("itarAllowFindPartForm"), request.getItarAllowFindPartForm()));
        }
        if (!StringHelper.isNullorEmpty(request.getItarAllowFindProcessForm())) {
            predicates.add(builder.equal(root.get("itarAllowFindProcessForm"), request.getItarAllowFindProcessForm()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowDashboardConfig())) {
            predicates.add(builder.equal(root.get("allowDashboardConfig"), request.getAllowDashboardConfig()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowProprietaryAttachments())) {
            predicates.add(builder.equal(root.get("allowProprietaryAttachments"), request.getAllowProprietaryAttachments()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowEnterpriseIdChange())) {
            predicates.add(builder.equal(root.get("allowEnterpriseIdChange"), request.getAllowEnterpriseIdChange()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowToReprintSerialnum())) {
            predicates.add(builder.equal(root.get("allowToReprintSerialnum"), request.getAllowToReprintSerialnum()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowViewArchive())) {
            predicates.add(builder.equal(root.get("allowViewArchive"), request.getAllowViewArchive()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowQueryLbuCodeMaint())) {
            predicates.add(builder.equal(root.get("allowQueryLbuCodeMaint"), request.getAllowQueryLbuCodeMaint()));
        }
        if (!StringHelper.isNullorEmpty(request.getEnablePartControl())) {
            predicates.add(builder.equal(root.get("enablePartControl"), request.getEnablePartControl()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowPartHoldRelease())) {
            predicates.add(builder.equal(root.get("allowPartHoldRelease"), request.getAllowPartHoldRelease()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowWoCloseVerification())) {
            predicates.add(builder.equal(root.get("allowWoCloseVerification"), request.getAllowWoCloseVerification()));
        }
        if (!StringHelper.isNullorEmpty(request.getLimitUserToCurrOp())) {
            predicates.add(builder.equal(root.get("limitUserToCurrOp"), request.getLimitUserToCurrOp()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowAmUseCriteriaStatus())) {
            predicates.add(builder.equal(root.get("allowAmUseCriteriaStatus"), request.getAllowAmUseCriteriaStatus()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowGtUseCriteriaStatus())) {
            predicates.add(builder.equal(root.get("allowGtUseCriteriaStatus"), request.getAllowGtUseCriteriaStatus()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowIpUseCriteriaStatus())) {
            predicates.add(builder.equal(root.get("allowIpUseCriteriaStatus"), request.getAllowIpUseCriteriaStatus()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowRiUseCriteriaStatus())) {
            predicates.add(builder.equal(root.get("allowRiUseCriteriaStatus"), request.getAllowRiUseCriteriaStatus()));
        }
        if (!StringHelper.isNullorEmpty(request.getAllowModifyAltOperation())) {
            predicates.add(builder.equal(root.get("allowModifyAltOperation"), request.getAllowModifyAltOperation()));
        }
        if (!StringHelper.isNullorEmpty(request.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), request.getRStatus()));
        }
        if (!StringHelper.isNullorEmpty(request.getApprovalGroup())) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<GSecToApprGrp> subRoot = subquery.from(GSecToApprGrp.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.equal(subRoot.get("businessUnit"), request.getBusinessUnit()));
            subPredicates.add(builder.equal(subRoot.get("approvalGroup"), request.getApprovalGroup()));
            subquery.select(subRoot.get("securityGroup"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("securityGroup"));
            predicates.add(builder.in(root.get("securityGroup")).value(subquery));
        }

        if (!StringHelper.isNullorEmpty(request.getToolType()) || !StringHelper.isNullorEmpty(request.getStockRoom())) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<AcGtAccess> subRoot = subquery.from(AcGtAccess.class);
            List<Predicate> subPredicates = new ArrayList<>();

            subPredicates.add(builder.equal(subRoot.get("businessUnit"), request.getBusinessUnit()));
            if (!StringHelper.isNullorEmpty(request.getToolType())) {
                subPredicates.add(builder.equal(subRoot.get("gtype"), request.getToolType()));
            }
            if (!StringHelper.isNullorEmpty(request.getStockRoom())) {
                subPredicates.add(builder.equal(subRoot.get("stockRoom"), request.getStockRoom()));
            }

            subquery.select(subRoot.get("securityGroup"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("securityGroup"));
            predicates.add(builder.in(root.get("securityGroup")).value(subquery));
        }

        criteriaQuery.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("securityGroup")));
        List<AcSecurityGroup> acSecurityGroups = session.createQuery(criteriaQuery).getResultList();
        
        List<AcSecurityGroupDTO> resultList = new ArrayList<>();
        for (AcSecurityGroup secGrp : acSecurityGroups) {
            AcSecurityGroupDTO dto = this.secGroupDtoFromSecGroup(session, secGrp);
            resultList.add(dto);
        }
        
        return resultList;
    }

    public GSecToApprGrp getSecGrpToApprRel(String securityGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GSecToApprGrp secGrpToApp = querySingle(session, GSecToApprGrp.class, conditions);
        return secGrpToApp;
    }
    
    public List<GSecToApprGrp> getSecGrpAssociatedToApprovalGrp(String approvalGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        List<GSecToApprGrp> secGrpToAppList = queryList(GSecToApprGrp.class, conditions, session);
        return secGrpToAppList;
    }

    public <T> List<T> getActiveTypeList(List<String> businessUnitList, Class<T> classType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if (classType.getCanonicalName().equals("com.tiptech.tipqadatamodel.domain.ChType") || classType.getCanonicalName().equals("com.tiptech.tipqadatamodel.domain.AmType")) {
            conditions.add(new QueryCondition(ConditionType.IN, "RStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<T> objectList = queryList(classType, conditions, session);
        return objectList;
    }

    public <T> List<T> getSecGrpRelList(String securityGroup, String businessUnit, Class<T> classType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        List<T> securityGroupRelObjList = queryList(classType, conditions, session);
        return securityGroupRelObjList;
    }
    
    public <T> List<T> getSecGrpRelList(List<String> securityGroup, String businessUnit, Class<T> classType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        List<T> securityGroupRelObjList = queryList(classType, conditions, session);
        return securityGroupRelObjList;
    }
    
    public AcIdSecgrpRel getAcIdSecgrpRel(String businessUnit, String loginid) {
        Session session = sessionFactory.getCurrentSession();
        return getAcIdSecgrpRel(session, businessUnit, loginid);
    }

    public AcIdSecgrpRel getAcIdSecgrpRel(Session session, String businessUnit, String loginid) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", "SUPERUSER"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "loginid", loginid));
        AcIdSecgrpRel acIdSecgrpRel = querySingle(session, AcIdSecgrpRel.class, conditions);
        return acIdSecgrpRel;
    }

    public AcIdSecgrpRel getAcIdSecgrpRel(String businessUnit, String loginid, String securityGroup) {
        Session session = sessionFactory.getCurrentSession();
        return getAcIdSecgrpRel(session, businessUnit, loginid, securityGroup);
    }

    public AcIdSecgrpRel getAcIdSecgrpRel(Session session, String businessUnit, String loginid, String securityGroup) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "loginid", loginid));
        AcIdSecgrpRel acIdSecgrpRel = querySingle(session, AcIdSecgrpRel.class, conditions);
        return acIdSecgrpRel;
    }

    public AcIdSecgrpRel getPrimarySecurityGroup (String businessUnit, String loginid) {
        Session session = sessionFactory.getCurrentSession();
        return getPrimarySecurityGroup(session, businessUnit, loginid);
    }

    public AcIdSecgrpRel getPrimarySecurityGroup (Session session, String businessUnit, String loginid) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "loginid", loginid));

        List<AcIdSecgrpRel> acIdSecgrpRelList = queryList(AcIdSecgrpRel.class, conditions, session);
        if(!isNull(acIdSecgrpRelList) && !acIdSecgrpRelList.isEmpty()) {
            for (AcIdSecgrpRel acIdSecgrpRel : acIdSecgrpRelList) {
                if ("T".equals(acIdSecgrpRel.getPrimarySecGroup())) {
                    return acIdSecgrpRel;
                }
            }
            return acIdSecgrpRelList.get(0);
        } else {
            return null;
        }
    }

    public List<SecGroupLoginRelDTO> getSecGrpToLoginIdList(String securityGroup, String businessUnit) {
        List<String> securityGroupList = new ArrayList<>();
        List<String> businessUnitList = new ArrayList<>();
        securityGroupList.add(securityGroup);
        businessUnitList.add(businessUnit);
        return getSecGrpToLoginIdList(securityGroupList, businessUnitList);
    }

    public List<SecGroupLoginRelDTO> getSecGrpToLoginIdList(List<String> securityGroupList, List<String> businessUnitList) {
        List<SecGroupLoginRelDTO> response = new ArrayList<>();
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" SELECT ID.LOGINID, AB.DEPT_NUM, ID.FIRSTNAME, ID.LASTNAME, AB.SUPERVISOR, ID.INSP_STAMP_ID, ID.PHONE, ID.PHONE_EXTENSION, ID.EMAIL, (SELECT PERSONNEL_TITLE FROM AC_IDS_bum WHERE LOGINID = ID.LOGINID AND BUSINESS_UNIT = AC.BUSINESS_UNIT) AS PERSONNEL_TITLE, \n"
                + " AC.SECURITY_GROUP, AC.BUSINESS_UNIT \n"
                + " FROM AC_ID_SECGRP_REL AC, AC_IDS ID, AC_IDS_BUM AB \n"
                + " WHERE     (AC.LOGINID = ID.LOGINID) \n"
                + " AND (ID.R_STATUS = 'A') \n"
                + " AND (AC.LOGINID = AB.LOGINID) \n"
                + " AND (AC.BUSINESS_UNIT = AB.BUSINESS_UNIT) \n"
                + " AND (AC.SECURITY_GROUP IN ( :securityGroup )) \n"
                + " AND (AC.BUSINESS_UNIT IN ( :businessUnit )) \n"
                + " ORDER BY ID.LOGINID ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("securityGroup", securityGroupList);
        query.setParameterList("businessUnit", businessUnitList);
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            SecGroupLoginRelDTO dto = new SecGroupLoginRelDTO();
            dto.setLoginId((String) item[0]);
            dto.setDepartNum((String) item[1]);
            dto.setFirstName((String) item[2]);
            dto.setLastName((String) item[3]);
            dto.setSupervisor((String) item[4]);
            dto.setInspStampId((String) item[5]);
            dto.setPhone((String) item[6]);
            dto.setPhoneExtension((String) item[7]);
            dto.setEmail((String) item[8]);
            dto.setPersonnelTitle((String) item[9]);
            dto.setSecurityGroup((String) item[10]);
            dto.setBusinessUnit((String) item[11]);
            response.add(dto);
        }
        return response;
    }

    public List<String> getAllowedModules(String loginid, String businessUnit) {
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(loginid, businessUnit);
        return getAllowedModulesFromAcIdsBum(acIdsBum);
    }

    private List<String> getAllowedModulesFromAcIdsBum(AcIdsBum acIdsBum) {
        Map<String, String> modulePropertyMap = getModulePropertyMap();

        List<String> allowedModules = PropertyHelper
                .getPropertyNamesByCondition(
                        acIdsBum,
                        (name, value) -> modulePropertyMap.containsKey(name) && "T".equals(value)
                )
                .stream()
                .map(propertyName -> modulePropertyMap.get(propertyName))
                .sorted()
                .collect(Collectors.toList());

        return allowedModules;
    }

    private Map<String, String> getModulePropertyMap() {
        HashMap<String, String> modulePropertyMap = new HashMap<>();

        modulePropertyMap.put("acTrace", "AC");
        modulePropertyMap.put("amTrace", "AM");
        modulePropertyMap.put("caTrace", "CA");
        modulePropertyMap.put("chTrace", "CH");
        modulePropertyMap.put("dmTrace", "DM");
        modulePropertyMap.put("gtTrace", "GT");
        modulePropertyMap.put("ipTrace", "IP");
        modulePropertyMap.put("ncTrace", "NC");
        modulePropertyMap.put("riTrace", "RI");
        modulePropertyMap.put("sfeTrace", "SFE");
        modulePropertyMap.put("snTrace", "SN");
        modulePropertyMap.put("spcTrace", "SPC");
        modulePropertyMap.put("srTrace", "SR");
        modulePropertyMap.put("tmTrace", "TM");
        modulePropertyMap.put("mdAccess", "MD");
        modulePropertyMap.put("tcmAccess", "TCM");
        modulePropertyMap.put("apqAccess", "APQ");
        modulePropertyMap.put("fmeAccess", "FME");
        modulePropertyMap.put("rskAccess", "RSK");
        modulePropertyMap.put("cmAccess", "CM");

        return modulePropertyMap;
    }

    public List<GtAllowPairDTO> getGtAllowedPairs(String businessUnit, List<String> groupList) {
        Session session = sessionFactory.getCurrentSession();
        return getGtAllowedPairs(session, businessUnit, groupList);
    }

    public List<GtAllowPairDTO> getGtAllowedPairs(Session session, String businessUnit, List<String> groupList) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT DISTINCT GTYPE, STOCK_ROOM \n");
        sql.append("FROM AC_GT_ACCESS \n");
        sql.append("WHERE BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND SECURITY_GROUP IN ( :groupList ) \n");
        sql.append("ORDER BY GTYPE, STOCK_ROOM \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("groupList", groupList);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> qlist = query.list();

        List<GtAllowPairDTO> response = new ArrayList<>();

        for (Object item[] : qlist) {
            GtAllowPairDTO dto = new GtAllowPairDTO();
            dto.setGtype((String) item[0]);
            dto.setStockRoom((String) item[1]);

            response.add(dto);
        }

        return response;
    }
    
    public boolean checkSecurityGroupProprietary(List<String> secGroupList, String proprietary, String businessUnit) {
        boolean result = false;
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcSecurityGroup> criteria = builder.createQuery(AcSecurityGroup.class);
        Root<AcSecurityGroup> root = criteria.from(AcSecurityGroup.class);

        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.in(root.get("securityGroup")).value(secGroupList));
        predicates.add(builder.equal(root.get("allowProprietaryAttachments"), proprietary));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<AcSecurityGroup> securityGroups = session.createQuery(criteria).getResultList();
        if(securityGroups != null && securityGroups.size() > 0){
            result = true;
        }
        
        return result;
    }

    public List<AcItemMasterUiConfig> getMaxRevisionItemMasterUiConfigForAllSecGroup() {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1064);
        sql.append(" SELECT aimuc.* \n");
        sql.append(" FROM AC_ITEM_MASTER_UI_CONFIG aimuc  \n");
        sql.append(" WHERE UI_CONFIG_REV = ( SELECT MAX(UI_CONFIG_REV)\n");
        sql.append(" FROM AC_ITEM_MASTER_UI_CONFIG aimuc2 \n");
        sql.append(" WHERE aimuc2.SECURITY_GROUP = aimuc.SECURITY_GROUP)\n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(AcItemMasterUiConfig.class);
        List<AcItemMasterUiConfig> itemMasterUiConfigs = query.list();
        return itemMasterUiConfigs;
    }

    public AcItemMasterUiConfig getItemMasterUiConfig(Session session, String securityGroup) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcItemMasterUiConfig> criteria = builder.createQuery(AcItemMasterUiConfig.class);
        Root<AcItemMasterUiConfig> root = criteria.from(AcItemMasterUiConfig.class);

        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("securityGroup"), securityGroup));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("uiConfigRev")));
        Query<AcItemMasterUiConfig> query = session.createQuery(criteria);
        query.setFirstResult(0);
        query.setMaxResults(1);
        List<AcItemMasterUiConfig> items = query.getResultList();
        if(!items.isEmpty()) {
            return items.get(0);
        } else {
            return null;
        }
    }

    public ApqPwadmin getAdvProductQualityModuleData(String securityGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(ApqPwadmin.class, conditions);
    }

    public CmPwadmin getChangeManagementModuleData(String securityGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(CmPwadmin.class, conditions);
    }

    public FmePwadmin getFailureModeEffectsModuleData(String securityGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(FmePwadmin.class, conditions);
    }

    public RskPwadmin getRiskManagementModuleData(String securityGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(RskPwadmin.class, conditions);
    }

    public StringBuilder getMenuItemAccessListSqlQuery(String moduleType, boolean multiBu) {
            StringBuilder sb = new StringBuilder(2000);
            sb.append("SELECT MA.ACCESS_TYPE, MA.AC_MODULE_ACCESS_PK, MNU.MENU_ID, MNU.MENU_ITEM, MNU.MENU_ITEM_DESC, MNU.MENU_TYPE, MNU.MODULE_TYPE, MNU.PARENT_MENU_ID, MA.SECURITY_GROUP, MA.BUSINESS_UNIT, MA.AC_GTSN, MNU.MODULE_SEQ \n");
            sb.append("FROM (SELECT * FROM AC_MENU_WEB WHERE MODULE_TYPE = :MODULE_TYPE) MNU \n");
            sb.append("LEFT JOIN (SELECT * FROM AC_MODULE_ACCESS \n");
            sb.append("WHERE SECURITY_GROUP = :SECURITYGROUP AND MODULE_TYPE = :MODULE_TYPE AND \n");
            if (multiBu) {
                sb.append("BUSINESS_UNIT IN ( :BUSINESS_UNIT ) \n");
            } else {
                sb.append("BUSINESS_UNIT = :BUSINESS_UNIT \n");
            }

            if ("GT".equals(moduleType)) {
                sb.append(" AND AC_GTSN = :AC_GTSN ");
            }

            sb.append(") MA ON MNU.MENU_ID = MA.MENU_ID ");

            return sb;
    }

    public List<String> getConditionalFormatAllowedBUList(String loginId, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT TCM_PWADMIN.BUSINESS_UNIT FROM TCM_PWADMIN \n");
        sql.append("INNER JOIN (SELECT AC_SECURITY_GROUP.SECURITY_GROUP, AC_SECURITY_GROUP.BUSINESS_UNIT \n");
        sql.append("            FROM AC_ID_SECGRP_REL \n");
        sql.append("            LEFT JOIN AC_SECURITY_GROUP \n");
        sql.append("                ON AC_ID_SECGRP_REL.SECURITY_GROUP = AC_SECURITY_GROUP.SECURITY_GROUP \n");
        sql.append("                AND AC_ID_SECGRP_REL.BUSINESS_UNIT = AC_SECURITY_GROUP.BUSINESS_UNIT \n");
        sql.append("            WHERE AC_ID_SECGRP_REL.LOGINID = :loginId \n");
        sql.append("            AND AC_SECURITY_GROUP.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append("            AND AC_SECURITY_GROUP.R_STATUS = 'A') AS SECURITY_GRP \n");
        sql.append("    ON TCM_PWADMIN.SECURITY_GROUP = SECURITY_GRP.SECURITY_GROUP \n");
        sql.append("    AND TCM_PWADMIN.BUSINESS_UNIT = SECURITY_GRP.BUSINESS_UNIT \n");
        sql.append("WHERE TCM_PWADMIN.CONDITIONAL_FORMATTING_ALW != 0 \n");
        sql.append("AND TCM_PWADMIN.BUSINESS_UNIT IN (:businessUnitList) \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnitList", businessUnitList);

        List<String> response = new ArrayList<>();
        List<Object[]> queryResult = query.list();
        for(Object item : queryResult) {
            response.add(StringHelper.getStringValueFromQueryResult(item));
    }
        
        return response;
}

    public boolean securityGrpAndAppGrpRelAlreadyExist(String securityGroup, String approvalGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSecToApprGrp> criteria = builder.createQuery(GSecToApprGrp.class);
        Root<GSecToApprGrp> root = criteria.from(GSecToApprGrp.class);

        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("securityGroup")).value(securityGroup));
        predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GSecToApprGrp> securityGroups = session.createQuery(criteria).getResultList();
        return securityGroups != null && securityGroups.size() > 0;
    }

    public <T> List<T> getSecGrpRelList(List<String> securityGroupList, List<String> businessUnitList, Class<T> classType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroupList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<T> securityGroupRelObjList = queryList(classType, conditions, session);
        return securityGroupRelObjList;
    }

    public List<AcItemMasterUiConfig> getMaxRevisionItemMasterUiConfigBySecurityGroups(List<String> securityGroupList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1064);
        sql.append(" SELECT aimuc.* \n");
        sql.append(" FROM AC_ITEM_MASTER_UI_CONFIG aimuc  \n");
        sql.append(" WHERE UI_CONFIG_REV = ( SELECT MAX(UI_CONFIG_REV)\n");
        sql.append(" FROM AC_ITEM_MASTER_UI_CONFIG aimuc2 \n");
        sql.append(" WHERE aimuc2.SECURITY_GROUP = aimuc.SECURITY_GROUP)\n");
        sql.append(" AND aimuc.SECURITY_GROUP IN (:securityGroups) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("securityGroups", securityGroupList);
        query.addEntity(AcItemMasterUiConfig.class);
        List<AcItemMasterUiConfig> itemMasterUiConfigs = query.list();
        return itemMasterUiConfigs;
    }

    public <T> List<T> getPwadminModuleData(String securityGroup, List<String> businessUnitList, Class<T> classType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "securityGroup", securityGroup));

        List<T> response = queryList(classType, conditions);
        return response;
    }

    public List<GtPwadmin> getGtPwadminList(String securityGroup, String gtype, String stockRoom, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1064);
        sql.append(" SELECT aga.AC_GTSN, gp.* \n");
        sql.append(" FROM GT_PWADMIN gp \n");
        sql.append(" LEFT JOIN AC_GT_ACCESS aga \n");
        sql.append(" ON aga.AC_GTSN = gp.AC_GTSN \n");
        sql.append(" AND aga.BUSINESS_UNIT = gp.BUSINESS_UNIT \n");
        sql.append(" WHERE aga.SECURITY_GROUP = :securityGroup \n");
        sql.append(" AND aga.GTYPE = :gtype \n");
        sql.append(" AND aga.STOCK_ROOM = :stockRoom \n");
        sql.append(" AND gp.BUSINESS_UNIT in (:businessUnitList) \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("securityGroup", securityGroup);
        query.setParameter("gtype", gtype);
        query.setParameter("stockRoom", stockRoom);
        query.setParameterList("businessUnitList", businessUnitList);
        query.addEntity(GtPwadmin.class);
        List<GtPwadmin> gtPwadminList = query.list();
        return gtPwadminList;
    }

    public List<AcMenuItemDTO> getGtMenuItemAccessList(String securityGroup, List<String> businessUnitList, String gtype, String stockRoom) {

        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1064);

        sql.append(" SELECT tab.ACCESS_TYPE, tab.AC_MODULE_ACCESS_PK, amw.MENU_ID, amw.MENU_ITEM, amw.MENU_ITEM_DESC, amw.MENU_TYPE, amw.MODULE_TYPE, amw.PARENT_MENU_ID, tab.SECURITY_GROUP, tab.BUSINESS_UNIT, tab.AC_GTSN, amw.MODULE_SEQ  \n");
        sql.append(" FROM AC_MENU_WEB amw  \n");
        sql.append(" LEFT JOIN ( \n");
        sql.append("     SELECT ama.*  \n");
        sql.append("     FROM AC_MODULE_ACCESS ama \n");
        sql.append("     INNER JOIN ( \n");
        sql.append("         SELECT * FROM AC_GT_ACCESS   \n");
        sql.append("         WHERE GTYPE = :gtype \n");
        sql.append("         AND STOCK_ROOM = :stockRoom \n");
        sql.append("         AND SECURITY_GROUP = :securityGroup \n");
        sql.append("         AND BUSINESS_UNIT in (:businessUnit) \n");
        sql.append("     ) aga \n");
        sql.append("     ON ama.BUSINESS_UNIT = aga.BUSINESS_UNIT  \n");
        sql.append("     AND ama.AC_GTSN = aga.AC_GTSN  \n");
        sql.append("     AND ama.MODULE_TYPE = :moduleType \n");
        sql.append("     AND ama.SECURITY_GROUP = :securityGroup \n");
        sql.append(" ) tab \n");
        sql.append(" ON amw.MENU_ID = tab.MENU_ID \n");
        sql.append(" WHERE amw.MODULE_TYPE = :moduleType \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("securityGroup", securityGroup);
        query.setParameterList("businessUnit", businessUnitList);
        query.setParameter("moduleType", "GT");
        query.setParameter("gtype", gtype);
        query.setParameter("stockRoom", stockRoom);

        List<Object[]> menuAccessList = query.list();
        List<AcMenuItemDTO> menuItemList = new ArrayList();

        for (Object o : menuAccessList) {
            Object row[] = (Object[]) o;
            AcMenuItemDTO menuItemDTO = new AcMenuItemDTO(row);
            menuItemList.add(menuItemDTO);
        }
        return menuItemList;
    }
}
