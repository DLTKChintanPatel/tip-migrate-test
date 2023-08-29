// LINT_TAG 7343BA82BF73793185320852DC4D3C3F03D3A18385EF4C6E076127763E3CFBD3
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GAutoLevelExt;
import com.tiptech.tipqadatamodel.dto.GAutoLevelDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.NoResultException;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
@Repository(value = "GAutoLevelDAO")
@Transactional
public class GAutoLevelDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GAutoLevelDTO> getAutoLevelList(Session session, String busUnit, String planCode, BigDecimal aql, String autoLevel, String autoLevelDesc, Long autoLevelOrder, String inspectionLevel, Long percentQty, String sampleType, String tipDefault) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);

        final List<Predicate> predicates = new ArrayList<>(10);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        if (StringUtils.isNotBlank(planCode)) {
            if (planCode.contains("%") || planCode.contains("_")) {
                predicates.add(builder.like(root.get("planCode"), planCode));
            } else {
                predicates.add(builder.equal(root.get("planCode"), planCode));
            }
        }
        if (aql != null) {
            predicates.add(builder.equal(root.get("aql"), aql));
        }
        if (StringUtils.isNotBlank(autoLevel)) {
            if (autoLevel.contains("%") || autoLevel.contains("_")) {
                predicates.add(builder.like(root.get("autoLevel"), autoLevel));
            } else {
                predicates.add(builder.equal(root.get("autoLevel"), autoLevel));
            }
        }
        if (StringUtils.isNotBlank(autoLevelDesc)) {
            if (autoLevelDesc.contains("%") || autoLevelDesc.contains("_")) {
                predicates.add(builder.like(root.get("autoLevelDesc"), autoLevelDesc));
            } else {
                predicates.add(builder.equal(root.get("autoLevelDesc"), autoLevelDesc));
            }
        }
        if (autoLevelOrder != null) {
            predicates.add(builder.equal(root.get("autoLevelOrder"), autoLevelOrder));
        }
        if (StringUtils.isNotBlank(inspectionLevel)) {
            if (inspectionLevel.contains("%") || inspectionLevel.contains("_")) {
                predicates.add(builder.like(root.get("inspectionLevel"), inspectionLevel));
            } else {
                predicates.add(builder.equal(root.get("inspectionLevel"), inspectionLevel));
            }
        }
        if (percentQty != null) {
            predicates.add(builder.equal(root.get("percentQty"), percentQty));
        }
        if (StringUtils.isNotBlank(sampleType)) {
            if (sampleType.contains("%") || sampleType.contains("_")) {
                predicates.add(builder.like(root.get("sampleType"), sampleType));
            } else {
                predicates.add(builder.equal(root.get("sampleType"), sampleType));
            }
        }
        if (StringUtils.isNotBlank(tipDefault)) {
            predicates.add(builder.equal(root.get("tipDefault"), tipDefault));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        criteria.select(root).orderBy(
            builder.asc(root.get("autoLevelOrder"))
        );
        
        List<GAutoLevel> tlist = session.createQuery(criteria).getResultList();
        
        String[] exclude = { "GAutoLevelPk" };
        List<GAutoLevelDTO> rlist = new ArrayList<>();
        
        for(GAutoLevel item : tlist) {
            GAutoLevelDTO dto = new GAutoLevelDTO();
            PropertyHelper.copyProperties(item, dto);
            dto.setgAutoLevelPk(item.getGAutoLevelPk());
                    
            GAutoLevelExt ext = item.getgAutoLevelExt();
            if (ext != null) {
                PropertyHelper.copyProperties(ext, dto, exclude);
            }
            
            rlist.add(dto);
        }
        
        return rlist;        
    }
    
    @Transactional
    public GAutoLevel getAutoLevel(String autoLevel, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAutoLevel(session, autoLevel, busUnit);
    }
        
    public GAutoLevel getAutoLevel(Session session, String autoLevel, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("autoLevel"), autoLevel)
        );
        GAutoLevel response = null;
        try {
            response = session.createQuery(criteria).getSingleResult();
        } catch (NoResultException e) {
            response = null;
        }

        return response;
    }
    
    @Transactional
    public List<GAutoLevel> get1916Levels(String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return get1916Levels(session, busUnit);
    }
    
    public List<GAutoLevel> get1916Levels(Session session, String busUnit) {
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("sampleType"), "1916")
        );
        criteria.orderBy(builder.asc(root.get("autoLevelOrder")));
        
        List<GAutoLevel> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    @Transactional
    public List<GAutoLevel> getAutoLevelsList(String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit)
        );
        criteria.orderBy(builder.asc(root.get("autoLevelOrder")));
        
        List<GAutoLevel> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public GAutoLevel getGAutoLevel(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        
        criteria.select(root).where(builder.equal(root.get("GAutoLevelPk"), pk));
        
        GAutoLevel level = null;
        List<GAutoLevel> ll = session.createQuery(criteria).getResultList();
        if (!ll.isEmpty()) {
            level = ll.get(0);
        }
        return level;
    }
    
    public GAutoLevelDTO saveAutoLevel(Session session, GAutoLevelDTO dto) {
        GAutoLevel gAutoLevel = null;
        if (dto.getgAutoLevelPk() > 0) {
            gAutoLevel = getGAutoLevel(session, dto.getgAutoLevelPk());
            if (gAutoLevel == null) {
                throw new IllegalArgumentException("RI_MASTER_NOT_FOUND");
            }
        } else {
            gAutoLevel = new GAutoLevel();
        }
        String[] exclude = { "GAutoLevelPk" };
        PropertyHelper.copyProperties(dto, gAutoLevel, exclude);
        
        GAutoLevelExt ext = gAutoLevel.getgAutoLevelExt();
        if (ext == null) {
            ext = new GAutoLevelExt();
            ext.setgAutoLevel(gAutoLevel);
            gAutoLevel.setgAutoLevelExt(ext);
        }
        PropertyHelper.copyProperties(dto, ext, exclude);
        
        session.saveOrUpdate(gAutoLevel);
        
        dto.setgAutoLevelPk(gAutoLevel.getGAutoLevelPk());
        return dto;
    }
    
    public boolean deleteAutoLevel(Session session, long pk) {
        GAutoLevel gAutoLevel = getGAutoLevel(session, pk);
        if (gAutoLevel == null) {
            throw new IllegalArgumentException("RI_MASTER_NOT_FOUND");
        }
        GAutoLevelExt ext = gAutoLevel.getgAutoLevelExt();
        if (ext != null) {
            session.remove(ext);
        }
        session.remove(gAutoLevel);
        
        return true;
    }

    public List<GAutoLevel> getAutoLevelList(List<String> autoLevelList, List<String> businessUnitList) {
        List<GAutoLevel> gAutoLevelResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "autoLevel", autoLevelList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        gAutoLevelResponseList = queryList(GAutoLevel.class, conditions);

        return gAutoLevelResponseList;
    }

    public List<GAutoLevelExt> getAutoLevelExtListByPkList(List<Long> gAutoLevelPkList, List<String> businessUnitList) {
        List<GAutoLevelExt> gAutoLevelExtResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "GAutoLevelPk", gAutoLevelPkList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        gAutoLevelExtResponseList = queryList(GAutoLevelExt.class, conditions);

        return gAutoLevelExtResponseList;
    }
    
}
