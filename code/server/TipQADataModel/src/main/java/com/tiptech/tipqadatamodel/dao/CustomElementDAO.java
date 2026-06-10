// LINT_TAG 12B871DF572A6A7AA4A4094D753EDAA7DFD7BF1ECC3CC69D9229495AF36B3B11
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AmCustomData;
import com.tiptech.tipqadatamodel.domain.ApqCustomData;
import com.tiptech.tipqadatamodel.domain.CaCustomData;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.ChCustomData;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.CmCustomData;
import com.tiptech.tipqadatamodel.domain.DmCustomData;
import com.tiptech.tipqadatamodel.domain.FmeCustomData;
import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiElementsData;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GtCustomData;
import com.tiptech.tipqadatamodel.domain.ImCustomData;
import com.tiptech.tipqadatamodel.domain.IpCustomData;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.OperationTimeLapseData;
import com.tiptech.tipqadatamodel.domain.RiCustomData;
import com.tiptech.tipqadatamodel.domain.RskCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustDataCalcHist;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.SrCustomData;
import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationTimeLapseBatchDataDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.TimeLapseBatchSelectListRecordDTO;
import com.tiptech.tipqadatamodel.dto.UiElemRecDTO;
import com.tiptech.tipqadatamodel.enums.DataSegmentColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.commons.collections4.CollectionUtils;
import org.apache.commons.collections4.ListUtils;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.math.BigDecimal;
import java.sql.Clob;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "CustomElementDAO")
@Transactional
public class CustomElementDAO extends BaseDAO {
    private static final String COMMA_DELIMITER = ",";
    private static final String NEW_LINE_SEPARATOR = "\n";
    @Autowired
    private PaginationUtilDAO paginationUtilDAO;

    public SnCustomData getAlreadySnSavedDataForElement(long elementId, long snsn, String serialNum, String businessUnit, String screenName, String batchNumber, Long pieceSequence) {
        Session session = sessionFactory.getCurrentSession();
        return getAlreadySnSavedDataForElement(session, elementId, snsn, serialNum, businessUnit, screenName, batchNumber, pieceSequence);
    }

    public SnCustomData getAlreadySnSavedDataForElement(Session session, long elementId, long snsn, String serialNum, String businessUnit, String screenName, String batchNumber, Long pieceSequence) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnCustomData> criteria = builder.createQuery(SnCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<SnCustomData> subRoot = subquery.from(SnCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("snsn"), snsn));
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subPredicates.add(builder.equal(subRoot.get("rStatus"), "A"));
        if(!isNullorEmpty(serialNum)) {
            subPredicates.add(builder.equal(subRoot.get("serialNum"), serialNum));
        }
        if(!isNullorEmpty(screenName)) {
            subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        } else {
            subPredicates.add(builder.equal(subRoot.get("screenName"), "shopData"));
        }
        if(!isNullorEmpty(batchNumber)) {
            subPredicates.add(builder.equal(subRoot.get("batchNumber"), batchNumber));
        }
        if (pieceSequence != null) {
            subPredicates.add(builder.equal(subRoot.get("pieceSequence"), pieceSequence));
        }  else {
            subPredicates.add(builder.isNull(subRoot.get("pieceSequence")));
        }
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));
        Root<SnCustomData> root = criteria.from(SnCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("snsn"), snsn));
        if(!isNullorEmpty(serialNum)) {
            predicates.add(builder.equal(root.get("serialNum"), serialNum));
        }
        if(!isNullorEmpty(screenName)) {
            predicates.add(builder.equal(root.get("screenName"), screenName));
        } else {
            predicates.add(builder.equal(root.get("screenName"), "shopData"));
        }
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(!isNullorEmpty(batchNumber)) {
            predicates.add(builder.equal(root.get("batchNumber"), batchNumber));
        }
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        if (pieceSequence != null) {
            predicates.add(builder.equal(root.get("pieceSequence"), pieceSequence));
        } else {
            predicates.add(builder.isNull(root.get("pieceSequence")));
        }
        predicates.add(builder.equal(root.get("revision"), subquery));
        // TCS-2246 SN_CUSTOM_DATA has no unique constrant atm so this is a fail safe.
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SnCustomData> resultList = session.createQuery(criteria).getResultList();
        if(resultList.size() > 1) {
            //This block is only for further debugging, no real impact on the logic
            //Logically, there should be only one record with element id, snsn and batch number combination
            logger.error("TCS-2246: Multipe sn_custom_data found for (elementId, snsn, batchNumber) combination ( " + elementId + ", " + snsn + ", " + batchNumber + " )");
            logger.error("TCS-2246: SN_CUSTOM_DATA_LIST For same element, batch and snsn: ");
            logger.error("TCS-2246: Sn custom data list: " + resultList.toString());
        }
        SnCustomData result = null;
        if(resultList != null && resultList.size() > 0) {
            result = resultList.get(0);
            session.evict(result);   //Detach object from hibernate so further updateRelation will not persist in database
        }
        return result;
    }

    public NcCustomData getAlreadyNcSavedDataForElement(long elementId, long ncsn, String ncLetter, long ncLine, String screenName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcCustomData> criteria = builder.createQuery(NcCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<NcCustomData> subRoot = subquery.from(NcCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("ncsn"), ncsn));
        subPredicates.add(builder.or(builder.equal(subRoot.get("screenName"), screenName),
                builder.equal(subRoot.get("screenName"), "popup")));
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        if(!isNullorEmpty(ncLetter)) {
            subPredicates.add(builder.equal(subRoot.get("ncLetter"), ncLetter));
        }
        if(ncLine != 0) {
            subPredicates.add(builder.equal(subRoot.get("ncLine"), ncLine));
        }
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<NcCustomData> root = criteria.from(NcCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.or(builder.equal(root.get("screenName"), screenName), builder.equal(root.get("screenName"), "popup")));
        if(!isNullorEmpty(ncLetter)) {
            predicates.add(builder.equal(root.get("ncLetter"), ncLetter));
        }
        if(ncLine != 0) {
            predicates.add(builder.equal(root.get("ncLine"), ncLine));
        }
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.desc(root.get("NcCustomDataPk")));
        List<NcCustomData> result = session.createQuery(criteria).getResultList();
        if(result.isEmpty()) {
            return null;
        } else {
            return result.get(0);
        }
    }

    public ChCustomData getAlreadyChSavedDataForElement(long elementId, long chsn, String chLetter, String screenName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCustomData> criteria = builder.createQuery(ChCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<ChCustomData> subRoot = subquery.from(ChCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("chsn"), chsn));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        if(!isNullorEmpty(chLetter)) {
            subPredicates.add(builder.equal(subRoot.get("chLetter"), chLetter));
        }
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<ChCustomData> root = criteria.from(ChCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("chsn"), chsn));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        if(!isNullorEmpty(chLetter)) {
            predicates.add(builder.equal(root.get("chLetter"), chLetter));
        }
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        ChCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public AmCustomData getAlreadyAmSavedDataForElement(long elementId, long amsn, String screenName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmCustomData> criteria = builder.createQuery(AmCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<AmCustomData> subRoot = subquery.from(AmCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("amsn"), amsn));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<AmCustomData> root = criteria.from(AmCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("amsn"), amsn));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        AmCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public DmCustomData getAlreadyDmSavedDataForElement(long elementId, long dmsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmCustomData> criteria = builder.createQuery(DmCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<DmCustomData> subRoot = subquery.from(DmCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("dmsn"), dmsn));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<DmCustomData> root = criteria.from(DmCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        DmCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public GtCustomData getAlreadyGtSavedDataForElement(long elementId, String toolNum, String businessUnit, String screenName) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtCustomData> criteria = builder.createQuery(GtCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<GtCustomData> subRoot = subquery.from(GtCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("toolNum"), toolNum));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<GtCustomData> root = criteria.from(GtCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("toolNum"), toolNum));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GtCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public IpCustomData getAlreadyIpSavedDataForElement(long elementId, long ipsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpCustomData> criteria = builder.createQuery(IpCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<IpCustomData> subRoot = subquery.from(IpCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("ipsn"), ipsn));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<IpCustomData> root = criteria.from(IpCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("ipsn"), ipsn));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        IpCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public RiCustomData getAlreadyRiSavedDataForElement(long elementId, long risn, String businessUnit, String screenName) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCustomData> criteria = builder.createQuery(RiCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<RiCustomData> subRoot = subquery.from(RiCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("risn"), risn));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<RiCustomData> root = criteria.from(RiCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("risn"), risn));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        RiCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public CaCustomData getAlreadyCaSavedDataForElement(long elementId, long casn, String caLetter, String screenName, String businessUnit) {
        // Bug 2532902: Screens caFollowUp and caIdentification don't use letters
        // For all other screens, CA_LETTER is required to prevent data mixing between letters A, B, C
        boolean isNonLetterScreen = "caFollowUp".equals(screenName) || "caIdentification".equals(screenName);

        if(!isNonLetterScreen && isNullorEmpty(caLetter)) {
            throw new IllegalArgumentException(
                "Bug 2532902: CA_LETTER is required for screen '" + screenName +
                "' to prevent data mixing between letters A, B, C. " +
                "Only caFollowUp and caIdentification screens allow null CA_LETTER."
            );
        }

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaCustomData> criteria = builder.createQuery(CaCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<CaCustomData> subRoot = subquery.from(CaCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("casn"), casn));
        subPredicates.add(builder.or(builder.equal(subRoot.get("screenName"), screenName),
                builder.equal(subRoot.get("screenName"), "popup")));
        // Only filter by CA_LETTER if provided (required for letter-based screens, optional for non-letter screens)
        if(!isNullorEmpty(caLetter)) {
            subPredicates.add(builder.equal(subRoot.get("caLetter"), caLetter));
        }
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<CaCustomData> root = criteria.from(CaCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("casn"), casn));
        predicates.add(builder.or(builder.equal(root.get("screenName"), screenName), builder.equal(root.get("screenName"), "popup")));
        // Only filter by CA_LETTER if provided
        if(!isNullorEmpty(caLetter)) {
            predicates.add(builder.equal(root.get("caLetter"), caLetter));
        }
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.desc(root.get("CaCustomDataPk")));
        List<CaCustomData> result = session.createQuery(criteria).getResultList();
        if(result.isEmpty()) {
            return null;
        } else {
            return result.get(0);
        }
    }

    public List<GUiElementsData> getSavedDataBySn(long moduleSn, List<Long> elementIdList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM G_UI_ELEMENTS_DATA A\n" +
                        "LEFT JOIN G_UI_ELEMENTS_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.MODULE_SN         = B.MODULE_SN\n" +
                        "AND A.REVISION          < B.REVISION\n" +
                        "WHERE B.REVISION       IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.MODULE_SN = :moduleSn");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElementsData.class);
        query.setParameter("moduleSn", moduleSn);
        query.setParameterList("elementIdList", elementIdList);
        List<GUiElementsData> result = query.list();    //QARBON -->G_UI_ELEMENTS_DATA
        return result;
    }

    public List<SnCustomData> getSnCustomElementsDataForAllRevision(long snsn, long snTransHistSn, List<Long> elementIdList, String businessUnit, String screenName) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnCustomData> criteria = builder.createQuery(SnCustomData.class);
        Root<SnCustomData> root = criteria.from(SnCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("elementId")).value(elementIdList));
        predicates.add(builder.equal(root.get("snsn"), snsn));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(!isNullorEmpty(screenName)) {
            predicates.add(builder.equal(root.get("screenName"), screenName));
        }
        if(snTransHistSn != 0) {
            predicates.add(builder.equal(root.get("snTransHistSnsn"), snTransHistSn));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SnCustomData> response = session.createQuery(criteria).list();
        return response;
    }

     public List<SnCustomData> getSnCustomElementsData(long snsn, long snTransHistSn, List<Long> elementIdList, String businessUnit, String screenName, String rStatus) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM SN_CUSTOM_DATA A\n" +
                        "LEFT JOIN SN_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.SCREEN_NAME = B.SCREEN_NAME \n" +
                        "AND A.BUSINESS_UNIT   = B.BUSINESS_UNIT\n" +
                        "AND A.SNSN        = B.SNSN\n" +
                        "AND ((A.SERIAL_NUM  = B.SERIAL_NUM) OR (A.SERIAL_NUM IS NULL OR A.SERIAL_NUM = ''))\n" +
                         "AND ((A.PIECE_SEQUENCE  = B.PIECE_SEQUENCE) OR (A.PIECE_SEQUENCE IS NULL))\n" +
                        "AND ((A.BATCH_NUMBER = B.BATCH_NUMBER) OR (A.BATCH_NUMBER IS NULL AND B.BATCH_NUMBER IS NULL))\n");
        sql.append("AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.BUSINESS_UNIT = :businessUnit\n ");
                        //"AND A.R_STATUS = 'A'\n");
        if(snTransHistSn != 0) {
//            sql.append("AND A.SN_TRANS_HIST_SNSN = :snTransHistSnsn \n");
//            sql.append("AND A.SNSN = 0 \n");
              sql.append("AND (A.SNSN = :snsn AND A.SN_TRANS_HIST_SNSN = 0 AND A.SERIAL_NUM IS NOT NULL) OR (A.SNSN = 0 AND A.SN_TRANS_HIST_SNSN = :snTransHistSnsn) \n");
        } else {
            sql.append("AND A.SNSN = :snsn \n");
        }
        if(!isNullorEmpty(rStatus)) {
            sql.append(" AND A.R_STATUS = :rStatus ");
        }
        sql.append("AND A.SCREEN_NAME = :screenName \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnCustomData.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        if(snTransHistSn != 0) {
            query.setParameter("snTransHistSnsn", snTransHistSn);
        }

        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        query.setParameter("snsn", snsn);
        if(!isNullorEmpty(screenName)){
            query.setParameter("screenName", screenName);
        } else {
           query.setParameter("screenName", "shopData");
        }
        List<SnCustomData> result = query.list();
        return result;
    }

    public List<SnCustomData> getSnCustomElementsDataAll(long snsn, long snTransHistSn, List<Long> elementIdList, String businessUnit, String screenName, String rStatus) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM SN_CUSTOM_DATA A\n" +
                        "LEFT JOIN SN_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.BUSINESS_UNIT   = B.BUSINESS_UNIT\n" +
                        "AND A.SNSN        = B.SNSN\n" +
                        "AND ((A.SERIAL_NUM  = B.SERIAL_NUM) OR (A.SERIAL_NUM IS NULL OR A.SERIAL_NUM = ''))\n" +
                        "AND ((A.PIECE_SEQUENCE  = B.PIECE_SEQUENCE) OR (A.PIECE_SEQUENCE IS NULL))\n" +
                        "AND ((A.BATCH_NUMBER = B.BATCH_NUMBER) OR (A.BATCH_NUMBER IS NULL AND B.BATCH_NUMBER IS NULL))\n");
        sql.append("AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.BUSINESS_UNIT = :businessUnit\n");
        if(snTransHistSn != 0) {
//            sql.append("AND A.SN_TRANS_HIST_SNSN = :snTransHistSnsn \n");
//            sql.append("AND A.SNSN = 0 \n");
              sql.append("AND (A.SNSN = :snsn AND A.SN_TRANS_HIST_SNSN = 0 AND A.SERIAL_NUM IS NOT NULL) OR (A.SNSN = 0 AND A.SN_TRANS_HIST_SNSN = :snTransHistSnsn) \n");
        } else {
            sql.append("AND A.SNSN = :snsn \n");
        }
        if(!isNullorEmpty(screenName)){
            sql.append("AND A.SCREEN_NAME = :screenName \n");
        }
        if(!isNullorEmpty(rStatus)) {
            sql.append("AND A.R_STATUS = :rStatus \n");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnCustomData.class);
        query.setParameter("businessUnit", businessUnit);
        //query.setParameterList("elementIdList", elementIdList);
        if(snTransHistSn != 0) {
            query.setParameter("snTransHistSnsn", snTransHistSn);
        }
        query.setParameter("snsn", snsn);
        if(!isNullorEmpty(screenName)){
            query.setParameter("screenName", screenName);
        }
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
        List<SnCustomData> result = query.list();
        return result;
    }

    public List<NcCustomData> getNcCustomElementsData(long ncSn, String ncLetter, long ncLine, String screenName, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM NC_CUSTOM_DATA A\n" +
                        "LEFT JOIN NC_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.NCSN        = B.NCSN\n" );
        if(!isNullorEmpty(ncLetter)) {
            sql.append("AND A.NC_LETTER   = B.NC_LETTER\n ");
        }
        if(ncLine != 0) {
            sql.append("AND A.NC_LINE     = B.NC_LINE\n ");
        }
        sql.append("AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                        "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                        "AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.NCSN = :ncSn \n" +
                        "AND A.BUSINESS_UNIT = :businessUnit \n" +
                        "AND (A.SCREEN_NAME = :screenName or A.SCREEN_NAME = 'popup')\n");
        if(!isNullorEmpty(ncLetter)) {
            sql.append(" AND A.NC_LETTER = :ncLetter \n ");
        }
        if(ncLine != 0) {
            sql.append(" AND A.NC_LINE = :ncLine \n ");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(NcCustomData.class);
        query.setParameter("ncSn", ncSn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        if(!isNullorEmpty(ncLetter)) {
            query.setParameter("ncLetter", ncLetter);
        }
        if(ncLine != 0) {
            query.setParameter("ncLine", ncLine);
        }
        query.setParameterList("elementIdList", elementIdList);
        List<NcCustomData> result = query.list();
        return result;
    }

    public List<ChCustomData> getChCustomElementsData(long chSn, String chLetter, String screenName, List<Long> elementIdList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getChCustomElementsData(session, chSn, chLetter, screenName, elementIdList, businessUnit);
    }

    public List<ChCustomData> getChCustomElementsData(Session session, long chSn, String chLetter, String screenName, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.* \n");
        sql.append("FROM CH_CUSTOM_DATA A \n");
        sql.append("LEFT JOIN CH_CUSTOM_DATA B \n");
        sql.append("ON A.ELEMENT_ID   = B.ELEMENT_ID \n");
        sql.append("AND A.CHSN        = B.CHSN \n" );
        if(!isNullorEmpty(chLetter)) {
            sql.append("AND A.CH_LETTER   = B.CH_LETTER \n ");
        }
        sql.append("AND A.SCREEN_NAME = B.SCREEN_NAME \n");
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT \n");
        sql.append("AND A.REVISION    < B.REVISION \n");
        sql.append("WHERE B.REVISION  IS NULL \n");
        sql.append("AND A.ELEMENT_ID IN (:elementIdList) \n");
        sql.append("AND A.CHSN = :chSn \n");
        sql.append("AND A.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND A.SCREEN_NAME = :screenName \n");
        if(!isNullorEmpty(chLetter)) {
            sql.append(" AND A.CH_LETTER = :chLetter \n ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(ChCustomData.class);
        query.setParameter("chSn", chSn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        if(!isNullorEmpty(chLetter)) {
            query.setParameter("chLetter", chLetter);
        }
        query.setParameterList("elementIdList", elementIdList);
        List<ChCustomData> result = query.list();
        return result;
    }

    public List<AmCustomData> getAmCustomElementsData(long amSn, String screenName, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM AM_CUSTOM_DATA A\n" +
                        "LEFT JOIN AM_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.AMSN        = B.AMSN\n" );
        sql.append("AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                        "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                        "AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.AMSN = :amSn \n" +
                        "AND A.BUSINESS_UNIT = :businessUnit \n" +
                        "AND A.SCREEN_NAME = :screenName \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(AmCustomData.class);
        query.setParameter("amSn", amSn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<AmCustomData> result = query.list();
        return result;
    }

    public List<DmCustomData> getDmCustomElementsData(long dmSn, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM DM_CUSTOM_DATA A\n" +
                        "LEFT JOIN DM_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.DMSN        = B.DMSN\n" );
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                        "AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.DMSN = :dmSn \n" +
                        "AND A.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(DmCustomData.class);
        query.setParameter("dmSn", dmSn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<DmCustomData> result = query.list();
        return result;
    }

    public List<GtCustomData> getGtCustomElementsData(String toolNum, List<Long> elementIdList, String businessUnit, String screenName) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT A.*\n");
        sql.append(" FROM GT_CUSTOM_DATA A\n");
        sql.append(" LEFT JOIN GT_CUSTOM_DATA B\n");
        sql.append(" ON A.ELEMENT_ID   = B.ELEMENT_ID\n");
        sql.append(" AND A.TOOL_NUM    = B.TOOL_NUM\n");
        sql.append(" AND A.SCREEN_NAME = b.SCREEN_NAME\n");
        sql.append(" AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n");
        sql.append(" AND A.REVISION < B.REVISION\n");
        sql.append(" WHERE B.REVISION  IS NULL\n");
        sql.append(" AND A.ELEMENT_ID IN (:elementIdList)\n");
        sql.append(" AND A.TOOL_NUM = :toolNum \n");
        sql.append(" AND A.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" AND A.SCREEN_NAME = :screenName\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GtCustomData.class);
        query.setParameter("toolNum", toolNum);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("screenName", screenName);
        query.setParameterList("elementIdList", elementIdList);
        List<GtCustomData> result = query.list();
        return result;
    }

    public List<IpCustomData> getIpCustomElementsData(long ipsn, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM IP_CUSTOM_DATA A\n" +
                        "LEFT JOIN IP_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.IPSN        = B.IPSN\n" );
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                        "AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.IPSN = :ipsn \n" +
                        "AND A.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(IpCustomData.class);
        query.setParameter("ipsn", ipsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<IpCustomData> result = query.list();
        return result;
    }

    public List<RiCustomData> getRiCustomElementsData(long risn, List<Long> elementIdList, String businessUnit, String screenName) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM RI_CUSTOM_DATA A\n" +
                        "LEFT JOIN RI_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.RISN        = B.RISN\n " +
                        "AND A.SCREEN_NAME = B.SCREEN_NAME\n " );
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                        "AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.RISN = :risn \n" +
                        "AND A.BUSINESS_UNIT = :businessUnit \n " +
                        "AND (A.SCREEN_NAME = :screenName)\n ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(RiCustomData.class);
        query.setParameter("risn", risn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        query.setParameter("screenName", screenName);
        List<RiCustomData> result = query.list();
        return result;
    }

    public List<CaCustomData> getCaCustomElementsData(long casn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getCaCustomElementsData(session, casn, businessUnit);
    }

    public List<CaCustomData> getCaCustomElementsData(Session session, long casn, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT A.* \n");
        sql.append("FROM CA_CUSTOM_DATA A \n");
        sql.append("LEFT JOIN CA_CUSTOM_DATA B ON A.G_UI_ELEMENTS_FK = B.G_UI_ELEMENTS_FK AND A.CASN = B.CASN AND A.REVISION < B.REVISION \n");
        sql.append("WHERE B.REVISION IS NULL \n");
        sql.append("AND A.CASN = :caSn \n");
        sql.append("AND A.BUSINESS_UNIT = :businessUnit \n");
        sql.append("ORDER BY A.SCREEN_NAME, A.ELEMENT_ID ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(CaCustomData.class);
        query.setParameter("caSn", casn);
        query.setParameter("businessUnit", businessUnit);

        List<CaCustomData> result = query.list();
        if (result == null) {
            result = new ArrayList<>();
        }
        return result;
    }

    public List<CaCustomData> getCaCustomElementsData(long caSn, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                "FROM CA_CUSTOM_DATA A\n" +
                "LEFT JOIN CA_CUSTOM_DATA B\n" +
                "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                "AND A.CASN        = B.CASN\n" +
                "AND A.SCREEN_NAME = B.SCREEN_NAME\n");
        sql.append( "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                "AND A.REVISION    < B.REVISION\n" +
                "WHERE B.REVISION  IS NULL\n" +
                "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                "AND A.CASN = :caSn \n" +
                "AND A.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(CaCustomData.class);
        query.setParameter("caSn", caSn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<CaCustomData> result = query.list();
        return result;
    }

    public List<CaCustomData> getCaCustomElementsData(long caSn, String caLetter, String screenName, List<Long> elementIdList, String businessUnit) {
        // Bug 2532902: Screens caFollowUp and caIdentification don't use letters
        // For all other screens, CA_LETTER is required to prevent data mixing between letters A, B, C
        boolean isNonLetterScreen = "caFollowUp".equals(screenName) || "caIdentification".equals(screenName);

        if(!isNonLetterScreen && isNullorEmpty(caLetter)) {
            throw new IllegalArgumentException(
                "Bug 2532902: CA_LETTER is required for screen '" + screenName +
                "' to prevent data mixing between letters A, B, C. " +
                "Only caFollowUp and caIdentification screens allow null CA_LETTER."
            );
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM CA_CUSTOM_DATA A\n" +
                        "LEFT JOIN CA_CUSTOM_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.CASN        = B.CASN\n");
        // Only join on CA_LETTER if provided
        if(!isNullorEmpty(caLetter)) {
            sql.append("AND A.CA_LETTER   = B.CA_LETTER\n");
        }
        sql.append("AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                        "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                        "AND A.REVISION    < B.REVISION\n" +
                        "WHERE B.REVISION  IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.CASN = :caSn \n");
        // Only filter by CA_LETTER if provided
        if(!isNullorEmpty(caLetter)) {
            sql.append("AND A.CA_LETTER = :caLetter \n");
        }
        sql.append("AND A.BUSINESS_UNIT = :businessUnit \n" +
                        "AND (A.SCREEN_NAME = :screenName or A.SCREEN_NAME = 'popup')\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(CaCustomData.class);
        query.setParameter("caSn", caSn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        // Only bind CA_LETTER parameter if provided
        if(!isNullorEmpty(caLetter)) {
            query.setParameter("caLetter", caLetter);
        }
        query.setParameterList("elementIdList", elementIdList);
        List<CaCustomData> result = query.list();
        return result;
    }

    public GUiCustomRecords getMaxVersionedCustomRecord(long moduleFk, long moduleRev, String moduleName) {
        Session session = sessionFactory.getCurrentSession();
        return getMaxVersionedCustomRecord(session, moduleFk, moduleRev, moduleName);
    }

    public GUiCustomRecords getMaxVersionedCustomRecord(Session session, long moduleFk, long moduleRev, String moduleName) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GUiCustomRecords> criteria = builder.createQuery(GUiCustomRecords.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<GUiCustomRecords> subRoot = subquery.from(GUiCustomRecords.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("moduleFk"), moduleFk));
        subPredicates.add(builder.lessThanOrEqualTo(subRoot.get("moduleRev"), moduleRev));
        subPredicates.add(builder.equal(subRoot.get("moduleName"), moduleName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<GUiCustomRecords> root = criteria.from(GUiCustomRecords.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("moduleFk"), moduleFk));
        predicates.add(builder.lessThanOrEqualTo(root.get("moduleRev"), moduleRev));
        predicates.add(builder.equal(root.get("moduleName"), moduleName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.desc(root.get("moduleRev")));
        List<GUiCustomRecords> result = session.createQuery(criteria).getResultList();
        if (result.isEmpty()) {
            return null;
        } else {
            return result.get(0);
        }
    }

    public GUiCustomRecords getLatestCustomRecord(long moduleFk, long moduleRev, String moduleName) {
        Session session = sessionFactory.getCurrentSession();
        return getLatestCustomRecord(session, moduleFk, moduleRev, moduleName);
    }

    public GUiCustomRecords getLatestCustomRecord(Session session, long moduleFk, long moduleRev, String moduleName) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GUiCustomRecords> criteria = builder.createQuery(GUiCustomRecords.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<GUiCustomRecords> subRoot = subquery.from(GUiCustomRecords.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("moduleFk"), moduleFk));
        subPredicates.add(builder.equal(subRoot.get("moduleRev"), moduleRev));
        subPredicates.add(builder.equal(subRoot.get("moduleName"), moduleName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<GUiCustomRecords> root = criteria.from(GUiCustomRecords.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("moduleFk"), moduleFk));
        predicates.add(builder.equal(root.get("moduleRev"), moduleRev));
        predicates.add(builder.equal(root.get("moduleName"), moduleName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GUiCustomRecords result = session.createQuery(criteria).uniqueResult();
        return result;
    }
    public List<GUiCustomRecords> getCustomRecordsByList( List<Long> moduleFk, String moduleName ) {
        Session session = sessionFactory.getCurrentSession();
        return getCustomRecordsByList(session, moduleFk, moduleName);
    }
    public List<GUiCustomRecords> getCustomRecordsByList(Session session, List<Long> moduleFk, String moduleName) {
        List<GUiCustomRecords> response = new ArrayList<>();

        // Add 10000 as threshold to prevent ran out of internal resources
        for (List<Long> moduleFkChunk: ListUtils.partition(moduleFk, 10000)) {
            List<GUiCustomRecords> customRecords = getCustomRecordsByListChunk(session, moduleFkChunk, moduleName);
            if(customRecords != null){
                response.addAll(customRecords);
            }
        }

        return response;
    }

    public List<GUiCustomRecords> getCustomRecordsByListChunk(Session session, List<Long> moduleFk, String moduleName) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                    "FROM G_UI_CUSTOM_RECORDS A  \n" +
                    "  LEFT JOIN G_UI_CUSTOM_RECORDS B  \n" +
                    "      ON A.MODULE_FK = B.MODULE_FK "+
                    "      AND A.MODULE_NAME = B.MODULE_NAME\n" +
                    "      AND A.REVISION < B.REVISION\n" +
                    "WHERE B.REVISION is NULL AND \n");
        sql.append(getInClause("A.MODULE_FK", moduleFk));
        sql.append(" AND A.MODULE_NAME = :moduleName ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiCustomRecords.class);
        query.setParameter("moduleName", moduleName);
        List<GUiCustomRecords> customRecords = query.list();
        return customRecords;
    }

    public GUiElements getUiElementByPk(long elementPk) {
        Session session = sessionFactory.getCurrentSession();
        return getUiElementByPk(session, elementPk);
    }

    public GUiElements getUiElementByPk(Session session, long elementPk) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"GUiElementsPk", elementPk));
        GUiElements result = querySingle(session, GUiElements.class, conditions);
        return result;
    }

    /**
     * Reads G_UI_ELEMENTS.ATTRIBUTES as a plain String within a single transaction.
     *
     * Uses a native SQL query with addScalar(STRING) so Oracle JDBC materialises the
     * CLOB via ResultSet.getString() during query execution, bypassing Hibernate 6's
     * ClobJdbcType / LOB-locator proxy entirely.  The previous entity-based approach
     * still failed on Oracle because Hibernate closes the ResultSet internally before
     * our code calls getSubString(), invalidating the Oracle LOB locator even inside
     * a @Transactional method.  SQL Server behaviour is unchanged.
     */
    public String getUiElementAttributesString(long elementPk) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery<?> query = session.createNativeQuery(
                "SELECT ATTRIBUTES FROM G_UI_ELEMENTS WHERE G_UI_ELEMENTS_PK = :pk");
        query.addScalar("ATTRIBUTES", StandardBasicTypes.STRING);
        query.setParameter("pk", elementPk);
        return (String) query.uniqueResult();
    }

    public GUiElements getUiElementByElementId(long elementId) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GUiElements> criteria = builder.createQuery(GUiElements.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<GUiElements> subRoot = subquery.from(GUiElements.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<GUiElements> root = criteria.from(GUiElements.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("revision"), subquery));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GUiElements result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public GUiElements getUiElementByElementIdAndBusinessUnit(long elementId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getUiElementByElementIdAndBusinessUnit(session, elementId, businessUnit);
    }

    public GUiElements getUiElementByElementIdAndBusinessUnit(Session session, long elementId, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GUiElements> criteria = builder.createQuery(GUiElements.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<GUiElements> subRoot = subquery.from(GUiElements.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<GUiElements> root = criteria.from(GUiElements.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("revision"), subquery));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GUiElements result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public List<GUiElements> getAllElementsByPk(List<Long> gUiElementsPk) {
        Session session = sessionFactory.getCurrentSession();
        return getAllElementsByPk(session, gUiElementsPk);
    }

    public List<GUiElements> getAllElementsByPk(Session session, List<Long> gUiElementsPk) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN,"GUiElementsPk", gUiElementsPk));
        List<GUiElements> result = queryList(GUiElements.class, conditions, session);
        return result;
    }

    public List<GUiElements> getLatestElementsByIds(Set<Long> elementIdList) {
        Session session = sessionFactory.getCurrentSession();
        return getLatestElementsByIds(session, elementIdList);
    }

    public List<GUiElements> getLatestElementsByIds(Session session, Set<Long> elementIdList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n")
                .append("FROM G_UI_ELEMENTS A\n")
                .append("LEFT JOIN G_UI_ELEMENTS B\n")
                .append("ON A.ELEMENT_ID   = B.ELEMENT_ID\n")
                .append("AND A.REVISION    < B.REVISION\n")
                .append("WHERE B.REVISION IS NULL\n")
                .append("AND A.ELEMENT_ID IN (:elementIdList)\n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElements.class);
        query.setParameterList("elementIdList", elementIdList);
        List<GUiElements> result = query.list();
        return result;
    }

    public List<GUiElementsRevisions> getAllElementsPkByModuleSn(long moduleSn, String businessUnit, String moduleName) {
        Session session = sessionFactory.getCurrentSession();
        return getAllElementsPkByModuleSn(session, moduleSn, businessUnit, moduleName);
    }

    public List<GUiElementsRevisions> getAllElementsPkByModuleSn(Session session, long moduleSn, String businessUnit, String moduleName) {
        //marker
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"moduleSn", moduleSn, "gUiElementsRevisionsId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit, "gUiElementsRevisionsId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"moduleName", moduleName, "gUiElementsRevisionsId"));
        List<GUiElementsRevisions> result = queryList(GUiElementsRevisions.class, conditions, session);
        return result;
    }

    public boolean createOrUpdateCustomRecord(Session session, GUiCustomRecords customRecords) {
        session.save(customRecords);
        return true;
    }

    public boolean createOrUpdateCustomRecord(GUiCustomRecords customRecords) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(customRecords);
           tx.commit();
           session.close();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    @Transactional
    public boolean createCustomElement(GUiElements uiEelement, String attributes) {
        return createCustomElement(sessionFactory.getCurrentSession(), uiEelement, attributes);
    }

    public boolean createCustomElement(Session session, GUiElements uiEelement, String attributes) {
        if(attributes != null){
            Clob clob = session.getLobHelper().createClob(attributes);
            uiEelement.setAttributes(clob);
        }
        Boolean success = false;
        try{
           session.saveOrUpdate(uiEelement);
           if(uiEelement.getElementId() == 0){
                uiEelement.setElementId(uiEelement.getGUiElementsPk());
           }
           success = true;
        }catch(Exception e){
            success = false;
            throw e;
        }
        return success;
    }

    public boolean saveOrUpdateElementData(GUiElementsData uiEelementData) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(uiEelementData);
           tx.commit();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public boolean saveOrUpdateElementRevision(GUiElementsRevisions uiEelementData) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(uiEelementData);
           tx.commit();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public boolean saveOrUpdateCustomData(Object customDataObject) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(customDataObject);
           tx.commit();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public List<GUiElements> findCustomElements(
              Session session, String label, String defaultSegmentLabel, String elementType, String businessUnit, String appliesToOperation,
            String appliesToNc, String appliesToRi, String appliesToIp, String appliesToCh, String appliesToCa,
            String appliesToAm, String appliesToDm, String appliesToGt, String appliesToSr, String appliesToApq,String appliesToRsk, String appliesToFme, String appliesToCm, String appliesToSn, String appliesToFleetManagement, String dataCaptureLevel, boolean isFromDataSegmentQuery, String machineCapable, String forEventType, String forEventBusinessUnit) {
        return findCustomElements(session, label, defaultSegmentLabel, elementType, businessUnit, appliesToOperation, appliesToNc, appliesToRi, appliesToIp, appliesToCh, appliesToCa, appliesToAm, appliesToDm, appliesToGt, appliesToSr, appliesToApq,appliesToRsk, appliesToFme, appliesToCm, appliesToSn, appliesToFleetManagement, dataCaptureLevel, isFromDataSegmentQuery, machineCapable, forEventType, forEventBusinessUnit, "A");
    }

    public List<GUiElements> findCustomElements(
            Session session, String label, String defaultSegmentLabel, String elementType, String businessUnit, String appliesToOperation,
            String appliesToNc, String appliesToRi, String appliesToIp, String appliesToCh, String appliesToCa, String appliesToAm, String appliesToDm, String appliesToGt, String appliesToSr, String appliesToApq, String appliesToRsk, String appliesToFme, String appliesToCm, String appliesToSn, String appliesToFleetManagement, String dataCaptureLevel, boolean isFromDataSegmentQuery, String machineCapable, String forEventType, String forEventBusinessUnit, String RStatus) {
        return findCustomElements(session, label, defaultSegmentLabel, elementType, Arrays.asList(businessUnit), appliesToOperation,
                appliesToNc, appliesToRi, appliesToIp, appliesToCh, appliesToCa, appliesToAm, appliesToDm, appliesToGt, appliesToSr, appliesToApq, appliesToRsk, appliesToFme, appliesToCm, appliesToSn, appliesToFleetManagement, dataCaptureLevel, isFromDataSegmentQuery, machineCapable, forEventType, forEventBusinessUnit, RStatus, null);
    }

    public List<GUiElements> findCustomElements(
            Session session, String label, String defaultSegmentLabel, String elementType, List<String> businessUnits, String appliesToOperation,
            String appliesToNc, String appliesToRi, String appliesToIp, String appliesToCh, String appliesToCa, String appliesToAm, String appliesToDm, String appliesToGt, String appliesToSr, String appliesToApq, String appliesToRsk, String appliesToFme, String appliesToCm, String appliesToSn, String appliesToFleetManagement, String dataCaptureLevel, boolean isFromDataSegmentQuery, String machineCapable, String forEventType, String forEventBusinessUnit, String RStatus, List<String> elementTypeList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                    "FROM G_UI_ELEMENTS A\n");

        if(!isNullorEmpty(forEventType) && !isNullorEmpty(forEventBusinessUnit)) {
            sql.append("INNER JOIN SN_EVENT_SEGMENT_REL C \n");
            sql.append("ON A.ELEMENT_ID = C.ELEMENT_ID \n");
            sql.append("AND A.BUSINESS_UNIT = C.ORIG_BUSINESS_UNIT \n");
            sql.append("AND A.SEGMENT_STYLE = 'F' \n");
            sql.append("AND C.EVENT_TYPE = :eventType \n");
            sql.append("AND C.BUSINESS_UNIT = :eventBusinessUnit \n");
            sql.append("AND C.APPLIES_TO_EVENT = 'T' \n");
            sql.append("AND C.REVISION = \n");
            sql.append("(SELECT MAX(C2.REVISION) FROM SN_EVENT_SEGMENT_REL C2 \n");
            sql.append("WHERE C2.EVENT_TYPE = :eventType \n");
            sql.append("AND C2.BUSINESS_UNIT = :eventBusinessUnit) \n");
        }

        sql.append("INNER JOIN \n" +
                "(SELECT X.ELEMENT_ID, X.REVISION \n" +
                "FROM \n" +
                "   G_UI_ELEMENTS X \n" +
                "INNER JOIN  \n" +
                "   (SELECT\n" +
                "       ELEMENT_ID, \n" +
                "       MAX(REVISION) REVISION \n" +
                "   FROM \n" +
                "       G_UI_ELEMENTS \n" +
                "   WHERE \n" +
                "       BUSINESS_UNIT IN (:businessUnits) \n" +
                "   GROUP BY \n" +
                "       ELEMENT_ID ) Y ON \n" +
                "   Y.ELEMENT_ID = X.ELEMENT_ID \n" +
                "   AND Y.REVISION = X.REVISION" +
                " WHERE 1=1 \n");

        if( !isNullorEmpty(appliesToOperation) ) {
            sql.append( " AND X.APPLIES_TO_OPERATION = :appliesToOperation \n");
        }
        if( !isNullorEmpty(appliesToNc) ) {
            sql.append( " AND X.APPLIES_TO_NC = :appliesToNc \n");
        }
        if( !isNullorEmpty(appliesToCh) ) {
            sql.append( " AND X.APPLIES_TO_CH = :appliesToCh \n");
        }
        if( !isNullorEmpty(appliesToRi) ) {
            sql.append( " AND X.APPLIES_TO_RI = :appliesToRi \n");
        }
        if( !isNullorEmpty(appliesToIp) ) {
            sql.append( " AND X.APPLIES_TO_IP = :appliesToIp \n");
        }
        if( !isNullorEmpty(appliesToCa) ) {
            sql.append( " AND X.APPLIES_TO_CA = :appliesToCa \n");
        }
        if( !isNullorEmpty(appliesToAm) ) {
            sql.append( " AND X.APPLIES_TO_AM = :appliesToAm \n");
        }
        if( !isNullorEmpty(appliesToDm) ) {
            sql.append( " AND X.APPLIES_TO_DM = :appliesToDm \n");
        }
        if( !isNullorEmpty(appliesToGt) ) {
            sql.append( " AND X.APPLIES_TO_GT = :appliesToGt \n");
        }
        if (!isNullorEmpty(appliesToSr)) {
            sql.append(" AND X.APPLIES_TO_SR = :appliesToSr \n");
        }
        if (!isNullorEmpty(appliesToApq)) {
            sql.append(" AND X.APPLIES_TO_APQ = :appliesToApq \n");
        }

        if (!isNullorEmpty(appliesToRsk)) {
            sql.append(" AND X.APPLIES_TO_RSK = :appliesToRsk \n");
        }
        if (!isNullorEmpty(appliesToFme)) {
            sql.append(" AND X.APPLIES_TO_FME = :appliesToFme \n");
        }
        if (!isNullorEmpty(appliesToCm)) {
            sql.append(" AND X.APPLIES_TO_CM = :appliesToCm \n");
        }
        if (!isNullorEmpty(appliesToSn)) {
            sql.append(" AND APPLIES_TO_SN = :appliesToSn \n");
        }
        if (!isNullorEmpty(appliesToFleetManagement)) {
            sql.append(" AND X.APPLIES_TO_FLEET_MANAGEMENT = :appliesToFleetManagement \n");
        }
        if( !isNullorEmpty(dataCaptureLevel) ) {
            sql.append( " AND X.DATA_CAPTURE_LEVEL = :dataCaptureLevel \n");
        }

        if(!isNullorEmpty(label)){
            if(label.contains("%") || label.contains("_")){
                sql.append(" AND UPPER(X.LABEL) like :label \n");
            }
            else{
                sql.append(" AND UPPER(X.LABEL) = :label \n");
            }
        }
        if(!isNullorEmpty(defaultSegmentLabel)){
            if(defaultSegmentLabel.contains("%") || defaultSegmentLabel.contains("_")){
                sql.append(" AND UPPER(X.DEFAULT_SEGMENT_LABEL) like :defaultSegmentLabel \n");
            }
            else{
                sql.append(" AND UPPER(X.DEFAULT_SEGMENT_LABEL) = :defaultSegmentLabel \n");
            }
        }
        if(!isNullorEmpty(elementType)){
            sql.append(" AND X.ELEMENT_TYPE = :elementType \n");
        } else if(CollectionUtils.isNotEmpty(elementTypeList)){
            sql.append(" AND X.ELEMENT_TYPE IN (:elementTypeList) \n");
        }
        if(!isNullorEmpty(machineCapable)) {
            if("T".equals(machineCapable)) {
                sql.append(" AND X.MACHINE_CAPABLE = 'T' \n");
            } else {
                sql.append(" AND ((X.MACHINE_CAPABLE IS NULL) OR (X.MACHINE_CAPABLE <> 'T')) \n");
            }
        }

        sql.append(" AND X.BUSINESS_UNIT IN (:businessUnits) \n");
//        sql.append(" GROUP BY ELEMENT_ID\n");

        sql.append("  ) B\n" +
                    "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                    "   AND A.REVISION = B.REVISION ");
        if (!isNullorEmpty(RStatus)) {
            sql.append("   AND A.R_STATUS = :rStatus\n");
        }

        if(isFromDataSegmentQuery){
            sql.append(" AND NOT (A.ELEMENT_TYPE = 'customDataCalculation' AND A.APPLIES_TO_OPERATION = 'F') ");
        }
        sql.append(" ORDER BY A.LABEL \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElements.class);
        query.setParameterList("businessUnits", businessUnits);

        if(!isNullorEmpty(forEventType) && !isNullorEmpty(forEventBusinessUnit)) {
            query.setParameter("eventType", forEventType);
            query.setParameter("eventBusinessUnit", forEventBusinessUnit);
        }

        if(!isNullorEmpty(label)){
            query.setParameter("label", label.toUpperCase().trim());
        }
        if(!isNullorEmpty(defaultSegmentLabel)){
            query.setParameter("defaultSegmentLabel", defaultSegmentLabel.toUpperCase().trim());
        }
        if(!isNullorEmpty(elementType)){
            query.setParameter("elementType", elementType);
        } else if(CollectionUtils.isNotEmpty(elementTypeList)){
            query.setParameterList("elementTypeList", elementTypeList);
        }
        if(!isNullorEmpty(appliesToOperation)){
            query.setParameter("appliesToOperation", appliesToOperation);
        }
        if(!isNullorEmpty(appliesToNc)){
            query.setParameter("appliesToNc", appliesToNc);
        }
        if(!isNullorEmpty(appliesToCh)){
            query.setParameter("appliesToCh", appliesToCh);
        }
        if(!isNullorEmpty(appliesToRi)){
            query.setParameter("appliesToRi", appliesToRi);
        }
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter("appliesToIp", appliesToIp);
        }
        if(!isNullorEmpty(appliesToCa)){
            query.setParameter("appliesToCa", appliesToCa);
        }
        if(!isNullorEmpty(appliesToAm)){
            query.setParameter("appliesToAm", appliesToAm);
        }
        if(!isNullorEmpty(appliesToDm)){
            query.setParameter("appliesToDm", appliesToDm);
        }
        if(!isNullorEmpty(appliesToGt)){
            query.setParameter("appliesToGt", appliesToGt);
        }
        if (!isNullorEmpty(appliesToSr)) {
            query.setParameter("appliesToSr", appliesToSr);
        }
        if (!isNullorEmpty(appliesToApq)) {
            query.setParameter("appliesToApq", appliesToApq);
        }
        if (!isNullorEmpty(appliesToRsk)) {
            query.setParameter("appliesToRsk", appliesToRsk);
        }
        if (!isNullorEmpty(appliesToFme)) {
            query.setParameter("appliesToFme", appliesToFme);
        }
        if (!isNullorEmpty(appliesToCm)) {
            query.setParameter("appliesToCm", appliesToCm);
        }
        if (!isNullorEmpty(appliesToSn)) {
            query.setParameter("appliesToSn", appliesToSn);
        }
        if (!isNullorEmpty(appliesToFleetManagement)) {
            query.setParameter("appliesToFleetManagement", appliesToFleetManagement);
        }
        if (!isNullorEmpty(dataCaptureLevel)){
            query.setParameter("dataCaptureLevel", dataCaptureLevel);
        }
        if (!isNullorEmpty(RStatus)) {
            query.setParameter("rStatus", RStatus);
        }
        List<GUiElements> result = query.list();

        return result;
    }

    public CteQueryResponseDTO getBaseCustomElementQuery(String cteName, String lockString,
            String label, String defaultSegmentLabel, String elementType, List<String> businessUnits, String appliesToOperation,
            String appliesToNc, String appliesToRi, String appliesToIp, String appliesToCh, String appliesToCa,
            String appliesToAm, String appliesToDm, String appliesToGt, String appliesToSr, String appliesToApq,
            String appliesToRsk, String appliesToFme, String appliesToCm, String appliesToSn,
            String appliesToFleetManagement, String dataCaptureLevel, boolean isFromDataSegmentQuery,
            String machineCapable, String forEventType, String forEventBusinessUnit, String RStatus,
            String filterString) {
        
        StringBuilder sql = new StringBuilder(512);
        sql.append(" " + cteName + " AS (\n");
        sql.append("SELECT A.*\n");
        sql.append("FROM G_UI_ELEMENTS A " + lockString + "\n");

        if(!isNullorEmpty(forEventType) && !isNullorEmpty(forEventBusinessUnit)) {
            sql.append("INNER JOIN SN_EVENT_SEGMENT_REL C \n");
            sql.append("ON A.ELEMENT_ID = C.ELEMENT_ID \n");
            sql.append("AND A.BUSINESS_UNIT = C.ORIG_BUSINESS_UNIT \n");
            sql.append("AND A.SEGMENT_STYLE = 'F' \n");
            sql.append("AND C.EVENT_TYPE = :eventType \n");
            sql.append("AND C.BUSINESS_UNIT = :eventBusinessUnit \n");
            sql.append("AND C.APPLIES_TO_EVENT = 'T' \n");
            sql.append("AND C.REVISION = \n");
            sql.append("(SELECT MAX(C2.REVISION) FROM SN_EVENT_SEGMENT_REL C2 \n");
            sql.append("WHERE C2.EVENT_TYPE = :eventType \n");
            sql.append("AND C2.BUSINESS_UNIT = :eventBusinessUnit) \n");
        }

        sql.append("INNER JOIN \n" +
                "(SELECT X.ELEMENT_ID, X.REVISION \n" +
                "FROM \n" +
                "   G_UI_ELEMENTS X \n" +
                "INNER JOIN  \n" +
                "   (SELECT\n" +
                "       ELEMENT_ID, \n" +
                "       MAX(REVISION) REVISION \n" +
                "   FROM \n" +
                "       G_UI_ELEMENTS \n" +
                "   WHERE \n" +
                "       BUSINESS_UNIT IN (:businessUnits) \n" +
                "   GROUP BY \n" +
                "       ELEMENT_ID ) Y ON \n" +
                "   Y.ELEMENT_ID = X.ELEMENT_ID \n" +
                "   AND Y.REVISION = X.REVISION" +
                " WHERE 1=1 \n");

        if( !isNullorEmpty(appliesToOperation) ) {
            sql.append( " AND X.APPLIES_TO_OPERATION = :appliesToOperation \n");
        }
        if( !isNullorEmpty(appliesToNc) ) {
            sql.append( " AND X.APPLIES_TO_NC = :appliesToNc \n");
        }
        if( !isNullorEmpty(appliesToCh) ) {
            sql.append( " AND X.APPLIES_TO_CH = :appliesToCh \n");
        }
        if( !isNullorEmpty(appliesToRi) ) {
            sql.append( " AND X.APPLIES_TO_RI = :appliesToRi \n");
        }
        if( !isNullorEmpty(appliesToIp) ) {
            sql.append( " AND X.APPLIES_TO_IP = :appliesToIp \n");
        }
        if( !isNullorEmpty(appliesToCa) ) {
            sql.append( " AND X.APPLIES_TO_CA = :appliesToCa \n");
        }
        if( !isNullorEmpty(appliesToAm) ) {
            sql.append( " AND X.APPLIES_TO_AM = :appliesToAm \n");
        }
        if( !isNullorEmpty(appliesToDm) ) {
            sql.append( " AND X.APPLIES_TO_DM = :appliesToDm \n");
        }
        if( !isNullorEmpty(appliesToGt) ) {
            sql.append( " AND X.APPLIES_TO_GT = :appliesToGt \n");
        }
        if (!isNullorEmpty(appliesToSr)) {
            sql.append(" AND X.APPLIES_TO_SR = :appliesToSr \n");
        }
        if (!isNullorEmpty(appliesToApq)) {
            sql.append(" AND X.APPLIES_TO_APQ = :appliesToApq \n");
        }
        if (!isNullorEmpty(appliesToRsk)) {
            sql.append(" AND X.APPLIES_TO_RSK = :appliesToRsk \n");
        }
        if (!isNullorEmpty(appliesToFme)) {
            sql.append(" AND X.APPLIES_TO_FME = :appliesToFme \n");
        }
        if (!isNullorEmpty(appliesToCm)) {
            sql.append(" AND X.APPLIES_TO_CM = :appliesToCm \n");
        }
        if (!isNullorEmpty(appliesToSn)) {
            sql.append(" AND X.APPLIES_TO_SN = :appliesToSn \n");
        }
        if (!isNullorEmpty(appliesToFleetManagement)) {
            sql.append(" AND X.APPLIES_TO_FLEET_MANAGEMENT = :appliesToFleetManagement \n");
        }
        if( !isNullorEmpty(dataCaptureLevel) ) {
            sql.append( " AND X.DATA_CAPTURE_LEVEL = :dataCaptureLevel \n");
        }

        if(!isNullorEmpty(label)){
            if(label.contains("%") || label.contains("_")){
                sql.append(" AND UPPER(X.LABEL) like :label \n");
            }
            else{
                sql.append(" AND UPPER(X.LABEL) = :label \n");
            }
        }
        if(!isNullorEmpty(defaultSegmentLabel)){
            if(defaultSegmentLabel.contains("%") || defaultSegmentLabel.contains("_")){
                sql.append(" AND UPPER(X.DEFAULT_SEGMENT_LABEL) like :defaultSegmentLabel \n");
            }
            else{
                sql.append(" AND UPPER(X.DEFAULT_SEGMENT_LABEL) = :defaultSegmentLabel \n");
            }
        }
        if(!isNullorEmpty(elementType)){
            sql.append(" AND X.ELEMENT_TYPE = :elementType \n");
        }
        if(!isNullorEmpty(machineCapable)) {
            if("T".equals(machineCapable)) {
                sql.append(" AND X.MACHINE_CAPABLE = 'T' \n");
            } else {
                sql.append(" AND ((X.MACHINE_CAPABLE IS NULL) OR (X.MACHINE_CAPABLE <> 'T')) \n");
            }
        }

        sql.append(" AND X.BUSINESS_UNIT IN (:businessUnits) \n");

        sql.append("  ) B\n" +
                    "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                    "   AND A.REVISION = B.REVISION ");
        if (!isNullorEmpty(RStatus)) {
            sql.append("   AND A.R_STATUS = :rStatus\n");
        }

        if(isFromDataSegmentQuery){
            sql.append(" AND NOT (A.ELEMENT_TYPE = 'customDataCalculation' AND A.APPLIES_TO_OPERATION = 'F') ");
        }
        
        if (!isNullorEmpty(filterString)) {
            sql.append(" AND " + filterString + " \n");
        }
        
        sql.append(")\n");
        
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public Map<Long, List<GUiElements>> findCustomElementsPagination(
            Session session, String label, String defaultSegmentLabel, String elementType, List<String> businessUnits, String appliesToOperation,
            String appliesToNc, String appliesToRi, String appliesToIp, String appliesToCh, String appliesToCa, String appliesToAm, String appliesToDm, String appliesToGt, String appliesToSr, String appliesToApq, String appliesToRsk, String appliesToFme, String appliesToCm, String appliesToSn, String appliesToFleetManagement, String dataCaptureLevel, boolean isFromDataSegmentQuery, String machineCapable, String forEventType, String forEventBusinessUnit, String RStatus, Map<String, String> loadOptions, Boolean exportingData) {
        
        Map<Long, List<GUiElements>> resultMap = new HashMap<>();
        
        Long skipRows = 0L;
        Long takeRows = 0L;
        String filterString = "";
        String lockString = "";
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
        }
        
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }

        Map<String, Object> filterParams = new HashMap<>();
        Map<String, Map<String,String>> columnMapping = DataSegmentColumns.toMap();
        if (loadOptions.containsKey("filter")) {
            ParameterizedFilter filterCriteria = paginationUtilDAO.getFilterStringWithParameters(loadOptions.get("filter"), columnMapping);
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
            filterString = filterString.replaceAll("G_UI_ELEMENTS\\.", "A.");
        }
        
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        
        // Create the initial CTE using the base method
        CteQueryResponseDTO initialCustomElementCte = getBaseCustomElementQuery("InitialCustomElementCte", lockString,
                label, defaultSegmentLabel, elementType, businessUnits, appliesToOperation, appliesToNc, appliesToRi, appliesToIp,
                appliesToCh, appliesToCa, appliesToAm, appliesToDm, appliesToGt, appliesToSr, appliesToApq,
                appliesToRsk, appliesToFme, appliesToCm, appliesToSn, appliesToFleetManagement, dataCaptureLevel,
                isFromDataSegmentQuery, machineCapable, forEventType, forEventBusinessUnit, RStatus, filterString);

        StringBuilder sql = new StringBuilder(2048);
        sql.append("WITH " + NEW_LINE_SEPARATOR);
        
        sql.append(initialCustomElementCte.getQueryString() + NEW_LINE_SEPARATOR);

        final String queryAlias = "PR";
        sql.append(paginationUtilDAO.getPaginatedResultsQueryString(initialCustomElementCte.getCteName(), queryAlias));

        if (isListNullOrEmpty(sortOptions)) {
            sql.append("ORDER BY " + queryAlias + ".G_UI_ELEMENTS_PK" + " DESC");
        } else {
            for (int i = 0; i< sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = DataSegmentColumns.getMappedColumn(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, queryAlias, i == 0));
                sql.append("\n");
            }
        }

        if (exportingData == null || !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        logger.debug(sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        // Add scalar mappings for database compatibility (Oracle vs SQL Server)
        // This approach is more efficient than primary key lookups
        query.addEntity("gui", GUiElements.class)
             .addScalar("TotalCount", StandardBasicTypes.LONG);
        query.setParameterList("businessUnits", businessUnits);

        if (exportingData == null || !exportingData) {
            query.setParameter("skipRows", skipRows);
            if (takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        if(!isNullorEmpty(forEventType) && !isNullorEmpty(forEventBusinessUnit)) {
            query.setParameter("eventType", forEventType);
            query.setParameter("eventBusinessUnit", forEventBusinessUnit);
        }

        if(!isNullorEmpty(label)){
            query.setParameter("label", label.toUpperCase().trim());
        }
        if(!isNullorEmpty(defaultSegmentLabel)){
            query.setParameter("defaultSegmentLabel", defaultSegmentLabel.toUpperCase().trim());
        }
        if(!isNullorEmpty(elementType)){
            query.setParameter("elementType", elementType);
        }
        if(!isNullorEmpty(appliesToOperation)){
            query.setParameter("appliesToOperation", appliesToOperation);
        }
        if(!isNullorEmpty(appliesToNc)){
            query.setParameter("appliesToNc", appliesToNc);
        }
        if(!isNullorEmpty(appliesToCh)){
            query.setParameter("appliesToCh", appliesToCh);
        }
        if(!isNullorEmpty(appliesToRi)){
            query.setParameter("appliesToRi", appliesToRi);
        }
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter("appliesToIp", appliesToIp);
        }
        if(!isNullorEmpty(appliesToCa)){
            query.setParameter("appliesToCa", appliesToCa);
        }
        if(!isNullorEmpty(appliesToAm)){
            query.setParameter("appliesToAm", appliesToAm);
        }
        if(!isNullorEmpty(appliesToDm)){
            query.setParameter("appliesToDm", appliesToDm);
        }
        if(!isNullorEmpty(appliesToGt)){
            query.setParameter("appliesToGt", appliesToGt);
        }
        if (!isNullorEmpty(appliesToSr)) {
            query.setParameter("appliesToSr", appliesToSr);
        }
        if (!isNullorEmpty(appliesToApq)) {
            query.setParameter("appliesToApq", appliesToApq);
        }
        if (!isNullorEmpty(appliesToRsk)) {
            query.setParameter("appliesToRsk", appliesToRsk);
        }
        if (!isNullorEmpty(appliesToFme)) {
            query.setParameter("appliesToFme", appliesToFme);
        }
        if (!isNullorEmpty(appliesToCm)) {
            query.setParameter("appliesToCm", appliesToCm);
        }
        if (!isNullorEmpty(appliesToSn)) {
            query.setParameter("appliesToSn", appliesToSn);
        }
        if (!isNullorEmpty(appliesToFleetManagement)) {
            query.setParameter("appliesToFleetManagement", appliesToFleetManagement);
        }
        if (!isNullorEmpty(dataCaptureLevel)){
            query.setParameter("dataCaptureLevel", dataCaptureLevel);
        }
        if (!isNullorEmpty(RStatus)) {
            query.setParameter("rStatus", RStatus);
        }

        List<GUiElements> response = new ArrayList<>();
        Long totalCount = 0L;

        List<Object[]> queryResponse = query.list();
        for(Object[] item : queryResponse) {
            // With addEntity() and addScalar(), the result structure is:
            // item[0] = GUiElements entity (mapped by Hibernate)
            // item[1] = TotalCount (Long, explicitly mapped)
            
            GUiElements dto = (GUiElements) item[0];
            totalCount = (Long) item[1];
            
            response.add(dto);
        }

        resultMap.put(totalCount, response);
        return resultMap;
    }

    public List<GUiRecordsToElements> getElementsByCustomRecord(long guiCustomRecordsPk, String screenName) {
        Session session = sessionFactory.getCurrentSession();
        return getElementsByCustomRecord(session, guiCustomRecordsPk, screenName);
    }

    public List<GUiRecordsToElements> getElementsByCustomRecord(Session session, long guiCustomRecordsPk, String screenName) {
        List<QueryCondition> conditions = new ArrayList();
       // Criteria cr = session.createCriteria(GUiRecordsToElements.class);
        conditions.add(new QueryCondition(ConditionType.EQ,"GUiCustomRecordsPk", guiCustomRecordsPk, "gUiRecordsToElementsId"));
        //Screen name will be null for operation code. In NC screen name would be any tab e.g. ncIdentification
        if( !isNullorEmpty(screenName) ) {
            conditions.add(new QueryCondition(ConditionType.EQ,"screenName", screenName, "gUiRecordsToElementsId"));
        }
        List<GUiRecordsToElements> result = queryList(GUiRecordsToElements.class, conditions, session);
        return result;
    }

    public List<GUiElements> getSegmentAuditTrail(long elementId) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"elementId", elementId));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        List<GUiElements> result = queryList(GUiElements.class, conditions, orderConditions);
        return result;
    }

    public boolean updateRecordsToElementsRelation(Session session, GUiRecordsToElements operationToCustomRecord) {
        session.save(operationToCustomRecord);
        return true;
    }

    public boolean updateRecordsToElementsRelation(GUiRecordsToElements operationToCustomRecord) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.save(operationToCustomRecord);
           tx.commit();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public GUiCustomRecords getLatestCustomRecord(long moduleFk, String moduleName) {
        Session session = sessionFactory.getCurrentSession();
        return getLatestCustomRecord(session, moduleFk, moduleName);
    }

    public GUiCustomRecords getLatestCustomRecord(Session session, long moduleFk, String moduleName) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GUiCustomRecords> criteria = builder.createQuery(GUiCustomRecords.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<GUiCustomRecords> subRoot = subquery.from(GUiCustomRecords.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("moduleFk"), moduleFk));
        subPredicates.add(builder.equal(subRoot.get("moduleName"), moduleName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<GUiCustomRecords> root = criteria.from(GUiCustomRecords.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("moduleFk"), moduleFk));
        predicates.add(builder.equal(root.get("moduleName"), moduleName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GUiCustomRecords result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public GUiElements getGUiElementOfSpecificRevision(long elementId, Long elementRev) {
        Session session = sessionFactory.getCurrentSession();
        return getGUiElementOfSpecificRevision(session, elementId, elementRev);
    }

    public GUiElements getGUiElementOfSpecificRevision(Session session, long elementId, Long elementRev) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "elementId", elementId));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", elementRev == null ? 0 : elementRev));
        if(session != null) {
            return querySingle(session, GUiElements.class, conditions);
        } else {
            return querySingle(GUiElements.class, conditions);
        }
    }

    public List<OperationTimeLapseData> getOperationTimeLapseList(long gOperationPk, long gUiElementPk, Long modulePk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT A.* FROM OPERATION_TIME_LAPSE_DATA A");
        sb.append(" INNER JOIN ");
        sb.append(" (SELECT MAX(OP_CODE_REVISION) AS OP_CODE_REVISION");
        sb.append(" FROM OPERATION_TIME_LAPSE_DATA");
        sb.append(" WHERE G_OPERATION_PK = :gOperationPk AND G_UI_ELEMENT_PK = :gUiElementPk AND ");
        if(modulePk != null) {
            sb.append("MODULE_PK = :modulePk) B");
        } else {
            sb.append(" MODULE_PK IS NULL) B");
        }
        sb.append(" ON A.OP_CODE_REVISION = B.OP_CODE_REVISION");
        sb.append(" WHERE G_OPERATION_PK = :gOperationPk AND G_UI_ELEMENT_PK = :gUiElementPk AND ");
        if(modulePk != null) {
            sb.append(" MODULE_PK = :modulePk\n");
        } else {
            sb.append(" MODULE_PK IS NULL");
        }

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(OperationTimeLapseData.class);
        query.setParameter("gOperationPk", gOperationPk);
        query.setParameter("gUiElementPk", gUiElementPk);
        if(modulePk != null) {
            query.setParameter( "modulePk", modulePk);
        }
        List<OperationTimeLapseData> result = query.list();
        return result;
    }

    public List<OperationTimeLapseData> getOperationTimeLapseList(long gOperationPk, long gUiElementPk, long opCodeRevision) {
        return getOperationTimeLapseList(gOperationPk, gUiElementPk, opCodeRevision, null);
    }

    public List<OperationTimeLapseData> getOperationTimeLapseList(long gOperationPk, long gUiElementPk, long opCodeRevision, Long modulePk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT A.* FROM OPERATION_TIME_LAPSE_DATA A");
        sb.append(" INNER JOIN ");
        sb.append(" (SELECT MAX(X.OP_CODE_REVISION) AS OP_CODE_REVISION");
        sb.append(" FROM OPERATION_TIME_LAPSE_DATA X");
        sb.append(" WHERE X.G_OPERATION_PK = :gOperationPk AND X.G_UI_ELEMENT_PK = :gUiElementPk AND ");
        if(modulePk != null) {
            sb.append(" X.MODULE_PK = :modulePk");
        } else {
            sb.append(" X.MODULE_PK IS NULL");
        }
        sb.append(" AND X.OP_CODE_REVISION <= :opCodeRevision) B");
        sb.append(" ON A.OP_CODE_REVISION = B.OP_CODE_REVISION");
        sb.append(" WHERE A.G_OPERATION_PK = :gOperationPk AND A.G_UI_ELEMENT_PK = :gUiElementPk AND ");
        if(modulePk != null) {
            sb.append(" A.MODULE_PK = :modulePk");
        } else {
            sb.append(" A.MODULE_PK IS NULL");
        }

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(OperationTimeLapseData.class);
        query.setParameter("gOperationPk", gOperationPk);
        query.setParameter("gUiElementPk", gUiElementPk);
        query.setParameter("opCodeRevision", opCodeRevision);
        if(modulePk != null) {
            query.setParameter("modulePk", modulePk);
        }
        List<OperationTimeLapseData> result = query.list();
        return result;
    }

    public List<OperationTimeLapseData> getTimeLapseOperationDataByModulePkList(List<Long> modulePkList) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT A.*\n");
        sb.append(" FROM OPERATION_TIME_LAPSE_DATA A\n");
        sb.append(" WHERE A.MODULE_PK  in (:modulePkList)\n");
        sb.append(" AND A.OP_CODE_REVISION  = (\n");
        sb.append(" SELECT MAX(B.OP_CODE_REVISION)\n");
        sb.append(" FROM OPERATION_TIME_LAPSE_DATA B\n");
        sb.append(" WHERE B.MODULE_PK = A.MODULE_PK )\n");


        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(OperationTimeLapseData.class);
        query.setParameterList( "modulePkList", modulePkList);
        List<OperationTimeLapseData> result = query.list();
        return result;
    }

    public List<GUiElements> getTimeLapseEvents(long gUiCustomRecordsPk){
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT A.* FROM G_UI_ELEMENTS A");
        sb.append(" LEFT JOIN G_UI_RECORDS_TO_ELEMENTS B");
        sb.append(" on A.ELEMENT_ID = B.G_UI_ELEMENTS_PK");
        sb.append(" and A.REVISION = B.G_UI_ELEMENTS_REVISION");
        sb.append(" where B.G_UI_CUSTOM_RECORDS_PK = :gUiCustomRecordsPk");
        sb.append(" and A.ELEMENT_TYPE = 'timeLapseEvent'");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(GUiElements.class);
        query.setParameter("gUiCustomRecordsPk", gUiCustomRecordsPk);
        List<GUiElements> result = query.list();
        return result;
    }

    public SnCustDataCalcHist getSnCustDataCalcHist(long snsn, long elementId, String businessUnit, long snTransHistSnsn, String batchNumber) {
        Session session = sessionFactory.getCurrentSession();
        return getSnCustDataCalcHist(session, snsn, elementId, businessUnit, snTransHistSnsn, batchNumber);
    }

    public SnCustDataCalcHist getSnCustDataCalcHist(Session session, long snsn, long elementId, String businessUnit, long snTransHistSnsn, String batchNumber) {
        SnCustDataCalcHist response = null;
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnCustDataCalcHist> criteria = builder.createQuery(SnCustDataCalcHist.class);
        Root<SnCustDataCalcHist> root = criteria.from(SnCustDataCalcHist.class);
        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(snTransHistSnsn != 0) {
            predicates.add(builder.equal(root.get("snTransHistSnsn"), snTransHistSnsn));
            predicates.add(builder.equal(root.get("snsn"), 0));
        } else {
            predicates.add(builder.equal(root.get("snsn"), snsn));
        }
        if(!isNullorEmpty(batchNumber)) {
            predicates.add(builder.equal(root.get("batchNumber"), batchNumber));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("revision")));
        List<SnCustDataCalcHist> list = session.createQuery(criteria).getResultList();
        if(list != null && list.size() > 0) {
            response = list.get(0);
        }
        return response;
    }

    public SnCustDataCalcHist saveSnCustDataCalcHist(SnCustDataCalcHist snCustData, String customDataCalc) {
        Session session = sessionFactory.getCurrentSession();
        return saveSnCustDataCalcHist(session, snCustData, customDataCalc);
    }

    public SnCustDataCalcHist saveSnCustDataCalcHist(Session session, SnCustDataCalcHist snCustData, String customDataCalc) {
        Clob clob = session.getLobHelper().createClob(customDataCalc);
        snCustData.setCustomDataCalc(clob);
        boolean success = saveObject(snCustData);
        if(success) {
            return snCustData;
        } else {
            return null;
        }
    }

    public void saveOrUpdateGUiElement(GUiElements uiElement, String attributes) {
        Session session = sessionFactory.openSession();
        if(attributes != null) {
            Clob clob = session.getLobHelper().createClob(attributes);
            uiElement.setAttributes(clob);
        }
        try {
           session.saveOrUpdate(uiElement);
        } finally {
            session.close();
        }
    }

    public List<TimeLapseBatchSelectListRecordDTO> getTimeLapseOperationCollectionBatchListRecords (long snsn, String businessUnit, Boolean isFromWarning) {
        Session session = sessionFactory.getCurrentSession();
        List<TimeLapseBatchSelectListRecordDTO> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT SN_CUSTOM_DATA.DATE_VALUE, \n");
        sb.append("     SFE_BATCH_RECORDS.BATCH_NUMBER, \n");
        sb.append("     SFE_BATCH_RECORDS.STATUS, \n");
        sb.append("     SFE_BATCH_RECORDS.QUANTITY, \n");
        sb.append("     G_SERIAL_ASSIGN.SERIALNUM \n");
        sb.append(" FROM SFE_BATCH_RECORDS");
        sb.append("     left JOIN SN_CUSTOM_DATA \n");
        sb.append("     ON (SFE_BATCH_RECORDS.SNSN = SN_CUSTOM_DATA.SNSN \n");
        sb.append("         AND SFE_BATCH_RECORDS.BATCH_NUMBER = SN_CUSTOM_DATA.BATCH_NUMBER \n");
        sb.append("         AND SFE_BATCH_RECORDS.BUSINESS_UNIT = SN_CUSTOM_DATA.BUSINESS_UNIT) \n");
        sb.append("     LEFT JOIN SFE_BATCH_TO_SERIAL_NUMS \n");
        sb.append("     ON (SFE_BATCH_RECORDS.SFE_BATCH_RECORDS_PK = SFE_BATCH_TO_SERIAL_NUMS.SFE_BATCH_RECORDS_PK) \n");
        sb.append("     LEFT JOIN G_SERIAL_ASSIGN \n");
        sb.append("     ON (G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK = SFE_BATCH_TO_SERIAL_NUMS.G_SERIAL_ASSIGN_PK) \n");
        sb.append("     LEFT JOIN G_UI_ELEMENTS  \n");
        sb.append("     ON (G_UI_ELEMENTS.G_UI_ELEMENTS_PK = SN_CUSTOM_DATA.ELEMENT_ID)  \n");
        sb.append(" WHERE SFE_BATCH_RECORDS.SNSN = :snsn");
        sb.append("     AND SFE_BATCH_RECORDS.BUSINESS_UNIT = :businessUnit");
        //dont want the element type of  timelapse just the start event time
        sb.append("     AND G_UI_ELEMENTS.ELEMENT_TYPE = 'datetime'");
        if (isFromWarning) {
            sb.append("     AND SFE_BATCH_RECORDS.STATUS != 'C'");
        }

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("snsn", snsn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResponse = query.list();

        for ( Object item[] : queryResponse ) {
            TimeLapseBatchSelectListRecordDTO dto = new TimeLapseBatchSelectListRecordDTO();
            int index = 0;
            dto.setStartDateTime( (Date) item[index++] );
            dto.setBatchNumber((String) item[index++] );
            dto.setStatus((String) item[index++] );
            dto.setQuantity((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setSerialNumber((String) item[index++] );
            response.add(dto);
        }
        return response;
    }

    public List<OperationTimeLapseBatchDataDTO> getOperationTimeLapseBatchList(long gOperationPk, long gUiElementPk, long opCodeRevision, long snsn, Long modulePk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT ");
        if (!ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append(" TOP 2 ");
        }
        sb.append(" A.OPERATION_TIME_LAPSE_DATA_PK,");
        sb.append(" A.G_OPERATION_PK,");
        sb.append(" A.G_UI_ELEMENT_PK,");
        sb.append(" A.DATA_SEGMENT_PK,");
        sb.append(" A.OPERATION_CODE_COLLECTION_PK,");
        sb.append(" A.OP_CODE_REVISION,");
        sb.append(" A.STEP_ORDER,");
        sb.append(" A.SUB_STEP_ORDER,");
        sb.append(" OP_TIME_LAPSE_BATCH_REL.BATCH_NUMBER,");
        sb.append(" OP_TIME_LAPSE_BATCH_REL.OP_COLLECTION_BATCH_NUMBER,");
        sb.append(" A.MODULE_PK");
        sb.append("  FROM OPERATION_TIME_LAPSE_DATA A");
        sb.append(" INNER JOIN ");
        sb.append(" (SELECT MAX(X.OP_CODE_REVISION) AS OP_CODE_REVISION");
        sb.append(" FROM OPERATION_TIME_LAPSE_DATA X");
        sb.append(" WHERE X.G_OPERATION_PK = :gOperationPk AND X.G_UI_ELEMENT_PK = :gUiElementPk");
        sb.append(" AND X.OP_CODE_REVISION <= :opCodeRevision");
        if(modulePk != null) {
            sb.append(" AND X.MODULE_PK = :modulePk");
        }
        sb.append(" ) B\n");
        sb.append(" ON A.OP_CODE_REVISION = B.OP_CODE_REVISION");
        sb.append(" LEFT JOIN ");
        sb.append(" OP_TIME_LAPSE_BATCH_REL OP_TIME_LAPSE_BATCH_REL");
        sb.append(" ON A.OPERATION_TIME_LAPSE_DATA_PK = OP_TIME_LAPSE_BATCH_REL.OPERATION_TIME_LAPSE_DATA_PK");
        sb.append(" AND OP_TIME_LAPSE_BATCH_REL.SNSN = :snsn");
        sb.append(" WHERE A.G_OPERATION_PK = :gOperationPk AND A.G_UI_ELEMENT_PK = :gUiElementPk");
        if(modulePk != null) {
            sb.append(" AND A.MODULE_PK = :modulePk \n");
        }
        sb.append(" ORDER BY A.OPERATION_TIME_LAPSE_DATA_PK DESC\n");

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append(" FETCH FIRST 2 ROWS ONLY ");
        }

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("gOperationPk", gOperationPk);
        query.setParameter("gUiElementPk", gUiElementPk);
        query.setParameter("opCodeRevision", opCodeRevision);
        query.setParameter("snsn", snsn);
        if(modulePk != null) {
            query.setParameter("modulePk", modulePk);
        }
        List<Object[]> queryResponse = query.list();
        List<OperationTimeLapseBatchDataDTO> result = new ArrayList<>();
        for ( Object item[] : queryResponse ) {
            OperationTimeLapseBatchDataDTO dto = new OperationTimeLapseBatchDataDTO();
            int index = 0;
            dto.setOperationTimeLapseDataPk((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setgOperationPk((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setgUiElementPk((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setDataSegmentPk((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setOperationCodeCollectionPk((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setOpCodeRevision((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setStepOrder((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setSubStepOrder((Number) item[index] != null ? ( (Number) item[index] ).longValue() : null );
            index++;
            dto.setBatchNumber((String) item[index++] );
            dto.setOpCollectionBatchNumber((String) item[index++] );
            dto.setModulePk(item[index] != null ? ((BigDecimal) item[index]).longValue() : null);
            index++;
            result.add(dto);
        }
        return result;
    }

    public List<UiElemRecDTO> getCaCustomeElementsByType(String typeCode, long typeRev, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getCaCustomeElementsByType(session, typeCode, typeRev, businessUnit);
    }

    public List<UiElemRecDTO> getCaCustomeElementsByType(Session session, String typeCode, long typeRev, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UE.G_UI_ELEMENTS_PK, \n");
        sql.append("UE.LABEL, \n");
        sql.append("UE.ELEMENT_TYPE, \n");
        sql.append("UE.ELEMENT_ID, \n");
        sql.append("UE.REVISION, \n");
        sql.append("URTO.SCREEN_NAME, \n");
        sql.append("URTO.IS_REQUIRED, \n");
        sql.append("UCR.MODULE_REV, \n");
        sql.append("CT.TYPE, \n");
        sql.append("CT.TYPE_REV, \n");
        sql.append("CT.TYPE_DESC \n");
        sql.append("FROM G_UI_ELEMENTS UE \n");
        sql.append("INNER JOIN G_UI_RECORDS_TO_ELEMENTS URTO ON URTO.G_UI_ELEMENTS_PK = UE.G_UI_ELEMENTS_PK \n");
        sql.append("INNER JOIN G_UI_CUSTOM_RECORDS UCR ON UCR.G_UI_CUSTOM_RECORDS_PK = URTO.G_UI_CUSTOM_RECORDS_PK \n");
        sql.append("    AND UCR.R_STATUS = 'A' AND UCR.ENABLE_CUSTOM_DATA_CAPTURE = 'T' \n");
        sql.append("INNER JOIN CA_TYPE_HIST CT ON CT.CA_TYPE_PK = UCR.MODULE_FK AND CT.TYPE_REV >= UCR.MODULE_REV \n");
        sql.append("WHERE UE.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND UCR.MODULE_NAME = 'CA' \n");
        sql.append("AND UCR.REVISION = (SELECT MAX(REVISION) FROM G_UI_CUSTOM_RECORDS UCR2 \n");
        sql.append("    WHERE UCR2.MODULE_FK = UCR.MODULE_FK AND UCR2.MODULE_REV = UCR.MODULE_REV \n");
        sql.append("    AND UCR2.MODULE_NAME = UCR.MODULE_NAME) \n");
        sql.append("AND CT.TYPE = :typeCode \n");
        sql.append("AND CT.TYPE_REV = :typeRev \n");
        sql.append("ORDER BY URTO.SCREEN_NAME, UE.ELEMENT_ID, UE.REVISION");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("typeCode", typeCode);
        query.setParameter("typeRev", typeRev);

        List<Object[]> queryResponse = query.list();

        List<UiElemRecDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            UiElemRecDTO dto = new UiElemRecDTO();

            dto.setgUiElementsPk(((BigDecimal)item[0]).longValue());
            dto.setLabel((String)item[1]);
            dto.setElementType((String)item[2]);
            dto.setElementId(((BigDecimal)item[3]).longValue());
            dto.setRevision(((BigDecimal)item[4]).longValue());
            dto.setScreenName((String)item[5]);
            dto.setIsRequired((String)item[6]);
            dto.setModuleRev(((BigDecimal)item[7]).longValue());
            dto.setType((String)item[8]);
            dto.setTypeRev(((BigDecimal)item[9]).longValue());
            dto.setTypeDesc((String)item[10]);

            response.add(dto);
        }

        return response;
    }


    public List<UiElemRecDTO> getCaCustomeElementsForAllScreens(Session session, String businessUnit, CaType caType) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DISTINCT UE.G_UI_ELEMENTS_PK, \n");
        sql.append("UE.LABEL, \n");
        sql.append("UE.ELEMENT_TYPE, \n");
        sql.append("UE.ELEMENT_ID, \n");
        sql.append("UE.REVISION, \n");
        sql.append("URTO.SCREEN_NAME \n");
        sql.append("FROM G_UI_CUSTOM_RECORDS UCR \n");
        sql.append("INNER JOIN G_UI_RECORDS_TO_ELEMENTS URTO ON UCR.G_UI_CUSTOM_RECORDS_PK = URTO.G_UI_CUSTOM_RECORDS_PK \n");
        sql.append("INNER JOIN G_UI_ELEMENTS UE ON URTO.G_UI_ELEMENTS_PK = UE.G_UI_ELEMENTS_PK\n");
        sql.append("WHERE UE.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND UCR.MODULE_NAME = 'CA' \n");
        sql.append("AND UCR.MODULE_REV <= :typeRev\n");
        sql.append("AND UCR.MODULE_FK = :typeCode\n");
        sql.append("AND UCR.REVISION = (SELECT MAX(REVISION) FROM G_UI_CUSTOM_RECORDS UCR2 \n");
        sql.append("    WHERE UCR2.MODULE_FK = UCR.MODULE_FK AND UCR2.MODULE_REV = UCR.MODULE_REV \n");
        sql.append("    AND UCR2.MODULE_NAME = UCR.MODULE_NAME) \n");
        sql.append("ORDER BY URTO.SCREEN_NAME, UE.ELEMENT_ID, UE.REVISION");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("typeRev", caType.getTypeRev());
        query.setParameter("typeCode", caType.getCaTypePk());


        List<Object[]> queryResponse = query.list();

        List<UiElemRecDTO> response = new ArrayList<>();
        if (!isNull(queryResponse)) {
            for (Object[] item : queryResponse) {
                UiElemRecDTO dto = new UiElemRecDTO();

                if (!isNull(item[0])) {
                    dto.setgUiElementsPk(((BigDecimal)item[0]).longValue());
                }
                dto.setLabel((String)item[1]);
                dto.setElementType((String)item[2]);
                if (!isNull(item[3])) {
                    dto.setElementId(((BigDecimal)item[3]).longValue());
                }
                if (!isNull(item[4])) {
                    dto.setRevision(((BigDecimal)item[4]).longValue());
                }
                dto.setScreenName((String)item[5]);

                response.add(dto);
            }
        }

        return response;
    }

    public boolean createOrUpdateGUiAssetSpecData(Session session, GUiAssetSpecData gUiAssetSpecData) {
        session.save(gUiAssetSpecData);
        return true;
    }

    public List<GUiAssetSpecData> getGUiAssetSpecDataByCustomRecPkAndElementId(long customRecordPk, long gUiElementId, String screenName) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "GUiCustomRecordsPk", customRecordPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "GUiElementsId", gUiElementId));
        if(screenName != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "screenName", screenName));
        }
        return queryList(GUiAssetSpecData.class, conditions);
    }

    public List<UiElemRecDTO> getChCustomElementsByType(String typeCode, long typeRev, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getChCustomElementsByType(session, typeCode, typeRev, businessUnit);
    }

    public List<UiElemRecDTO> getChCustomElementsForAllScreens(ChType chType, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DISTINCT UE.G_UI_ELEMENTS_PK, \n");
        sql.append("UE.LABEL, \n");
        sql.append("UE.ELEMENT_TYPE, \n");
        sql.append("UE.ELEMENT_ID, \n");
        sql.append("UE.REVISION, \n");
        sql.append("URTO.SCREEN_NAME \n");
        sql.append("FROM G_UI_CUSTOM_RECORDS UCR \n");
        sql.append("INNER JOIN G_UI_RECORDS_TO_ELEMENTS URTO ON UCR.G_UI_CUSTOM_RECORDS_PK = URTO.G_UI_CUSTOM_RECORDS_PK \n");
        sql.append("INNER JOIN G_UI_ELEMENTS UE ON URTO.G_UI_ELEMENTS_PK = UE.G_UI_ELEMENTS_PK\n");
        sql.append("WHERE UE.BUSINESS_UNIT IN :busUnit \n");
        sql.append("AND UCR.MODULE_NAME = 'CH' \n");
        sql.append("AND UCR.MODULE_REV <= :typeRev\n");
        sql.append("AND UCR.MODULE_FK = :typeCode\n");
        sql.append("AND UCR.REVISION = (SELECT MAX(REVISION) FROM G_UI_CUSTOM_RECORDS UCR2 \n");
        sql.append("    WHERE UCR2.MODULE_FK = UCR.MODULE_FK AND UCR2.MODULE_REV = UCR.MODULE_REV \n");
        sql.append("    AND UCR2.MODULE_NAME = UCR.MODULE_NAME) \n");
        sql.append("ORDER BY URTO.SCREEN_NAME, UE.ELEMENT_ID, UE.REVISION");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("busUnit", buList);
        query.setParameter("typeCode", chType.getChTypeKey());
        query.setParameter("typeRev", chType.getTypeRev());

        List<Object[]> queryResponse = query.list();

        List<UiElemRecDTO> response = new ArrayList<>();
        if (!isNull(queryResponse)) {
            for (Object[] item : queryResponse) {
                UiElemRecDTO dto = new UiElemRecDTO();

                if (!isNull(item[0])) {
                    dto.setgUiElementsPk(((BigDecimal)item[0]).longValue());
                }
                dto.setLabel((String)item[1]);
                dto.setElementType((String)item[2]);
                if (!isNull(item[3])) {
                    dto.setElementId(((BigDecimal)item[3]).longValue());
                }
                if (!isNull(item[4])) {
                    dto.setRevision(((BigDecimal)item[4]).longValue());
                }
                dto.setScreenName((String)item[5]);

                response.add(dto);
            }
        }

        return response;
    }

    public List<UiElemRecDTO> getChCustomElementsByType(Session session, String typeCode, long typeRev, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UE.G_UI_ELEMENTS_PK, \n");
        sql.append("UE.LABEL, \n");
        sql.append("UE.ELEMENT_TYPE, \n");
        sql.append("UE.ELEMENT_ID, \n");
        sql.append("UE.REVISION, \n");
        sql.append("URTO.SCREEN_NAME, \n");
        sql.append("URTO.IS_REQUIRED, \n");
        sql.append("UCR.MODULE_REV, \n");
        sql.append("CT.CH_TYPE, \n");
        sql.append("CT.TYPE_REV, \n");
        sql.append("CT.TYPE_DESC \n");
        sql.append("FROM G_UI_ELEMENTS UE \n");
        sql.append("INNER JOIN G_UI_RECORDS_TO_ELEMENTS URTO ON URTO.G_UI_ELEMENTS_PK = UE.G_UI_ELEMENTS_PK \n");
        sql.append("INNER JOIN G_UI_CUSTOM_RECORDS UCR ON UCR.G_UI_CUSTOM_RECORDS_PK = URTO.G_UI_CUSTOM_RECORDS_PK \n");
        sql.append("    AND UCR.R_STATUS = 'A' AND UCR.ENABLE_CUSTOM_DATA_CAPTURE = 'T' \n");
        sql.append("INNER JOIN CH_TYPE CT ON CT.CH_TYPE_KEY = UCR.MODULE_FK AND CT.TYPE_REV >= UCR.MODULE_REV \n");
        sql.append("WHERE UE.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND UCR.MODULE_NAME = 'CH' \n");
        sql.append("AND UCR.REVISION = (SELECT MAX(REVISION) FROM G_UI_CUSTOM_RECORDS UCR2 \n");
        sql.append("    WHERE UCR2.MODULE_FK = UCR.MODULE_FK AND UCR2.MODULE_REV = UCR.MODULE_REV \n");
        sql.append("    AND UCR2.MODULE_NAME = UCR.MODULE_NAME) \n");
        sql.append("AND CT.CH_TYPE = :typeCode \n");
        sql.append("AND CT.TYPE_REV = :typeRev \n");
        sql.append("ORDER BY URTO.SCREEN_NAME, UE.ELEMENT_ID, UE.REVISION");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("typeCode", typeCode);
        query.setParameter("typeRev", typeRev);

        List<Object[]> queryResponse = query.list();

        List<UiElemRecDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            UiElemRecDTO dto = new UiElemRecDTO();

            dto.setgUiElementsPk(((BigDecimal)item[0]).longValue());
            dto.setLabel((String)item[1]);
            dto.setElementType((String)item[2]);
            dto.setElementId(((BigDecimal)item[3]).longValue());
            dto.setRevision(((BigDecimal)item[4]).longValue());
            dto.setScreenName((String)item[5]);
            dto.setIsRequired((String)item[6]);
            dto.setModuleRev(((BigDecimal)item[7]).longValue());
            dto.setType((String)item[8]);
            dto.setTypeRev(((BigDecimal)item[9]).longValue());
            dto.setTypeDesc((String)item[10]);

            response.add(dto);
        }

        return response;
    }

    public List<SrCustomData> getSrCustomElementsData(String vnumber, String screenName, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                "FROM SR_CUSTOM_DATA A\n" +
                "LEFT JOIN SR_CUSTOM_DATA B\n" +
                "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                "AND A.V_NUMBER = B.V_NUMBER\n" );
        sql.append("AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                "AND A.REVISION < B.REVISION\n" +
                "WHERE B.REVISION IS NULL\n" +
                "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                "AND A.V_NUMBER = :vnumber \n" +
                "AND A.BUSINESS_UNIT = :businessUnit \n" +
                "AND (A.SCREEN_NAME = :screenName)\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SrCustomData.class);
        query.setParameter("vnumber", vnumber);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<SrCustomData> result = query.list();
        return result;
    }

    public SrCustomData getAlreadySrSavedDataForElement(long elementId, String vnumber, String screenName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrCustomData> criteria = builder.createQuery(SrCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<SrCustomData> subRoot = subquery.from(SrCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("vnumber"), vnumber));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<SrCustomData> root = criteria.from(SrCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("vnumber"), vnumber));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SrCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public List<ApqCustomData> getApqCustomElementsData(long apqsn, String screenName, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                "FROM APQ_CUSTOM_DATA A\n" +
                "LEFT JOIN APQ_CUSTOM_DATA B\n" +
                "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                "AND A.APQSN = B.APQSN\n" +
                "AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                "AND A.REVISION < B.REVISION\n" +
                "WHERE B.REVISION IS NULL\n" +
                "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                "AND A.APQSN = :apqsn \n" +
                "AND A.BUSINESS_UNIT = :businessUnit \n" +
                "AND (A.SCREEN_NAME = :screenName)\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(ApqCustomData.class);
        query.setParameter("apqsn", apqsn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<ApqCustomData> result = query.list();
        return result;
    }

    public List<RskCustomData> getRskCustomElementsData(long rsksn, String screenName, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                "FROM RSK_CUSTOM_DATA A\n" +
                "LEFT JOIN RSK_CUSTOM_DATA B\n" +
                "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                "AND A.RSKSN = B.RSKSN\n" +
                "AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                "AND A.REVISION < B.REVISION\n" +
                "WHERE B.REVISION IS NULL\n" +
                "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                "AND A.RSKSN = :rsksn \n" +
                "AND A.BUSINESS_UNIT = :businessUnit \n" +
                "AND (A.SCREEN_NAME = :screenName)\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(RskCustomData.class);
        query.setParameter("rsksn", rsksn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<RskCustomData> result = query.list();
        return result;
    }

    public List<FmeCustomData> getFmeCustomElementsData(long fmesn, String screenName, List<Long> elementIdList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                "FROM FME_CUSTOM_DATA A\n" +
                "LEFT JOIN FME_CUSTOM_DATA B\n" +
                "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                "AND A.FMESN = B.FMESN\n" +
                "AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                "AND A.REVISION < B.REVISION\n" +
                "WHERE B.REVISION IS NULL\n" +
                "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                "AND A.FMESN = :fmesn \n" +
                "AND A.BUSINESS_UNIT = :businessUnit \n" +
                "AND (A.SCREEN_NAME = :screenName)\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(FmeCustomData.class);
        query.setParameter("fmesn", fmesn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        List<FmeCustomData> result = query.list();
        return result;
    }

    public ApqCustomData getAlreadyApqSavedDataForElement(long elementId, long apqsn, String screenName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ApqCustomData> criteria = builder.createQuery(ApqCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<ApqCustomData> subRoot = subquery.from(ApqCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("apqsn"), apqsn));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<ApqCustomData> root = criteria.from(ApqCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("apqsn"), apqsn));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        ApqCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public RskCustomData getAlreadyRskSavedDataForElement(long elementId, long rsksn, String screenName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RskCustomData> criteria = builder.createQuery(RskCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<RskCustomData> subRoot = subquery.from(RskCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("rsksn"), rsksn));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<RskCustomData> root = criteria.from(RskCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("rsksn"), rsksn));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        RskCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public FmeCustomData getAlreadyFmeSavedDataForElement(long elementId, long fmesn, String screenName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<FmeCustomData> criteria = builder.createQuery(FmeCustomData.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<FmeCustomData> subRoot = subquery.from(FmeCustomData.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get("fmesn"), fmesn));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<FmeCustomData> root = criteria.from(FmeCustomData.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get("fmesn"), fmesn));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        FmeCustomData result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public List<ImCustomData> getImCustomElementData(long gitemMasterPk, String screenName, List<Long> elementIdList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return (List<ImCustomData>) getCustomElementData(session, gitemMasterPk, screenName, elementIdList, businessUnit, "IM_CUSTOM_DATA", "G_ITEM_MASTER_PK", ImCustomData.class);
    }


    public List<?> getCustomElementData(Session session, long moduleSn, String screenName, List<Long> elementIdList, String businessUnit, String customTableName, String moduleSnFieldName, Class domainClass) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                "FROM " + customTableName +" A\n" +
                "LEFT JOIN " + customTableName + " B\n" +
                "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                "AND A." + moduleSnFieldName + " = B." + moduleSnFieldName + "\n" );
        sql.append("AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                "AND A.REVISION    < B.REVISION\n" +
                "WHERE B.REVISION  IS NULL\n");
        if (elementIdList.size() !=0 ) {
            sql.append ( "AND A.ELEMENT_ID IN (:elementIdList)\n");
        }
        sql.append("AND A." + moduleSnFieldName + " = :moduleSn \n" +
                "AND A.BUSINESS_UNIT = :businessUnit \n" +
                "AND A.SCREEN_NAME = :screenName \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(domainClass);
        query.setParameter("moduleSn", moduleSn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        if (elementIdList.size() !=0 ) {
            query.setParameterList("elementIdList", elementIdList);
        }
        List<?> result = query.list();
        return result;
    }


    public Object getAlreadySaveCustomData(long elementId, long moduleSn, String businessUnit, String screenName, String customTableName, String moduleSnFieldName, Class domain) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append(" SELECT *\n");
        sb.append(" FROM " + customTableName  +"\n");
        sb.append(" WHERE ELEMENT_ID = :elementId \n");
        sb.append(" AND " + moduleSnFieldName +" = :moduleSn\n");
        sb.append(" AND BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND REVISION = (SELECT MAX(REVISION)\n");
        sb.append(" FROM "+ customTableName +"\n");
        sb.append(" WHERE ELEMENT_ID = :elementId \n");
        sb.append(" AND " + moduleSnFieldName + " = :moduleSn )\n");
        sb.append(" AND SCREEN_NAME = :screenName");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("moduleSn", moduleSn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("elementId", elementId);
        query.setParameter("screenName", screenName);

        query.addEntity(domain);

        return query.uniqueResult();

    }

    public Long getNextPieceSequenceNumber( long snsn, String batchNumber, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select MAX(PIECE_SEQUENCE) ");
        sql.append(" from SN_CUSTOM_DATA ");
        sql.append(" where SNSN = :snsn ");
        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("snsn", snsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Number result = (Number) query.uniqueResult();
        if (result == null) {
            result = 1L;
        } else {
            result = result.longValue()+1;
        }
        return result.longValue();
    }


    public List<SnCustomData> getSnCustomElementsPieceData(long snsn, List<Long> elementIdList, String batchNumber, String serialNum, Long pieceSequence, String businessUnit, String screenName) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                "FROM SN_CUSTOM_DATA A\n" +
                "LEFT JOIN SN_CUSTOM_DATA B\n" +
                "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                "AND A.BUSINESS_UNIT   = B.BUSINESS_UNIT\n" +
                "AND A.SNSN        = B.SNSN\n" +
                "AND ((A.SERIAL_NUM  = B.SERIAL_NUM) OR (A.SERIAL_NUM IS NULL OR A.SERIAL_NUM = ''))\n" +
                "AND ((A.PIECE_SEQUENCE  = B.PIECE_SEQUENCE) OR (A.PIECE_SEQUENCE IS NULL))\n" +
                "AND ((A.BATCH_NUMBER = B.BATCH_NUMBER) OR (A.BATCH_NUMBER IS NULL AND B.BATCH_NUMBER IS NULL))\n");
        sql.append("AND A.REVISION    < B.REVISION\n" +
                "WHERE B.REVISION  IS NULL\n" +
                "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                "AND A.BUSINESS_UNIT = :businessUnit\n" +
                "AND A.BATCH_NUMBER = :batchNumber\n" +
                "AND A.SERIAL_NUM = :serialNum\n" +
                "AND A.R_STATUS = 'A'\n");
        if(pieceSequence != null) {
            sql.append("AND A.PIECE_SEQUENCE = :pieceSequence \n");
        }
        sql.append("AND A.SNSN = :snsn \n");
        sql.append("AND A.SCREEN_NAME = :screenName \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnCustomData.class);
        query.setParameter("batchNumber", batchNumber);
        query.setParameter("serialNum", serialNum);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        if (pieceSequence != null) {
            query.setParameter("pieceSequence", pieceSequence);
        }
        query.setParameter("snsn", snsn);
        if(!isNullorEmpty(screenName)){
            query.setParameter("screenName", screenName);
        }
        List<SnCustomData> result = query.list();
        return result;
    }

    public List<GUiElements> getAllElementsByLabel(List<String> labels, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT a.*\n");
        sql.append(" FROM \n");
        sql.append(" 	G_UI_ELEMENTS a \n");
        sql.append(" WHERE \n");
        sql.append(" 	a.LABEL IN :labels \n");
        sql.append(" 	AND a.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append(" 	AND a.REVISION = ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		MAX(b.REVISION) \n");
        sql.append(" 	FROM \n");
        sql.append(" 		G_UI_ELEMENTS b \n");
        sql.append(" 	WHERE \n");
        sql.append(" 		b.LABEL = a.LABEL \n");
        sql.append(" 		AND b.ELEMENT_ID = a.ELEMENT_ID  \n");
        sql.append(" 		AND b.BUSINESS_UNIT = a.BUSINESS_UNIT) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElements.class);
        query.setParameterList("labels", labels);
        query.setParameterList("businessUnitList", businessUnitList);
        return query.list();
    }

    public List<SnCustDataCalcHist> getSnCustCalcHistDataListBySnsn(long minStepSn, String businessUnit) {
        List<QueryCondition>  conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", minStepSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(SnCustDataCalcHist.class, conditions);
    }

    private <T> String getCustomDataTableName(Class<T> className) {
        if (CmCustomData.class.equals(className)) {
            return "CM_CUSTOM_DATA";
        } else if (ImCustomData.class.equals(className)) {
            return "IM_CUSTOM_DATA";
        } else if (NcCustomData.class.equals(className)) {
            return "NC_CUSTOM_DATA";
        }
        return null;
    }

    private <T> String getCustomDataSnColumnName(Class<T> className) {
        if (CmCustomData.class.equals(className)) {
            return "CMSN";
        } else if (ImCustomData.class.equals(className)) {
            return "G_ITEM_MASTER_PK";
        } else if (NcCustomData.class.equals(className)) {
            return "NCSN";
        }
        return null;
    }
    private <T> String getCustomDataSnPropertyName(Class<T> className) {
        if(CmCustomData.class.equals(className)) {
            return "cmsn";
        }
        return null;
    }

    public <T> List<T> getCustomElementsData(Class<T> className, long sn, String screenName, List<Long> elementIdList,
                                             String businessUnit, boolean fromAudit) {
        StringBuilder sql = new StringBuilder(2048);
        String tableName = getCustomDataTableName(className);
        String snColumnName = getCustomDataSnColumnName(className);
        if(isNullorEmpty(tableName) || isNullorEmpty(snColumnName)) {
            throw new IllegalArgumentException("Table name or Sn column name for custom data not found for the class Name: " + className.getName());
        }
        sql.append("SELECT A.*\n" +
                "FROM " + tableName + " A\n");
        if (fromAudit) {
            sql.append("WHERE 1 = 1\n");
        } else {
            sql.append("LEFT JOIN "+ tableName + " B\n" +
                    "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                    "AND A."+ snColumnName + " = B."+ snColumnName + "\n" +
                    "AND A.SCREEN_NAME = B.SCREEN_NAME\n" +
                    "AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n" +
                    "AND A.REVISION < B.REVISION\n" +
                    "WHERE B.REVISION IS NULL\n");
        }
        sql.append("AND A.ELEMENT_ID IN (:elementIdList)\n" +
                "AND A."+ snColumnName + " = :sn \n" +
                "AND A.BUSINESS_UNIT = :businessUnit \n" +
                "AND (A.SCREEN_NAME = :screenName)\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<T> query = session.createNativeQuery(sql.toString(), className);
        query.setParameter("sn", sn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        return query.list();
    }

    public <T> T getAlreadySavedDataForElement(Class<T> className, long elementId, long sn, String screenName, String businessUnit) {
        String snProperty = getCustomDataSnPropertyName(className);
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<T> criteria = builder.createQuery(className);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<T> subRoot = subquery.from(className);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("elementId"), elementId));
        subPredicates.add(builder.equal(subRoot.get(snProperty), sn));
        subPredicates.add(builder.equal(subRoot.get("screenName"), screenName));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<T> root = criteria.from(className);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("elementId"), elementId));
        predicates.add(builder.equal(root.get(snProperty), sn));
        predicates.add(builder.equal(root.get("screenName"), screenName));
        predicates.add(builder.equal(root.get("revision"), subquery));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).uniqueResult();
    }

    public List<TraceableCustomData> getTraceableConfigCustomData(Long ulsn, BigDecimal ulRev, String businessUnit, List<Long> elementIds, boolean isUpperLevel) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (elementIds != null && !elementIds.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "elementId", elementIds));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", ulsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(isUpperLevel ? ConditionType.EQ : ConditionType.GT, "llsn", 0));
        return queryList(TraceableCustomData.class, conditions);
    }

    public List<TraceableCustomData> getUpperAndLowerLevelCustomDataByUlsn(List<Long> ulsnList, String businessUnit) {
        StringBuilder sql = new StringBuilder(6144);
        sql.append(" SELECT A.* \n");
        sql.append(" FROM \n");
        sql.append(" 	TRACEABLE_CUSTOM_DATA A \n");
        sql.append(" INNER JOIN ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		ULSN, \n");
        sql.append(" 		MAX(UL_REV) UL_REV, \n");
        sql.append(" 		BUSINESS_UNIT \n");
        sql.append(" 	FROM \n");
        sql.append(" 		TRACEABLE_CUSTOM_DATA \n");
        sql.append(" 	GROUP BY \n");
        sql.append(" 		ULSN, \n");
        sql.append(" 		BUSINESS_UNIT) B \n");
        sql.append(" ON \n");
        sql.append(" 	A.ULSN = B.ULSN \n");
        sql.append(" 	AND A.UL_REV = B.UL_REV \n");
        sql.append(" 	AND A.BUSINESS_UNIT = B.BUSINESS_UNIT \n");
        sql.append(" WHERE  \n");
        sql.append(" 	A.ULSN IN :ulsnList  \n");
        sql.append(" 	AND A.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), TraceableCustomData.class);
        query.setParameterList("ulsnList", ulsnList);
        query.setParameter("businessUnit", businessUnit);
        return query.list();
    }

    public List<CmCustomData> getCmCustomElementsDataList(long cmsn, String screenName, List<Long> elementIdList, List<Long> cmEngChngReqRelPkList, String businessUnit) throws Exception {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.* \n");
        sql.append("FROM CM_CUSTOM_DATA A \n");

        sql.append("INNER JOIN ( \n");
        sql.append("	SELECT CM_ENG_CHNG_REQ_REL_PK, MAX(REVISION) REVISION , BUSINESS_UNIT \n");
        sql.append("	FROM CM_CUSTOM_DATA \n");
        sql.append("	GROUP BY CMSN, CM_ENG_CHNG_REQ_REL_PK, BUSINESS_UNIT  \n");
        sql.append(") B \n");
        sql.append("ON A.CM_ENG_CHNG_REQ_REL_PK = B.CM_ENG_CHNG_REQ_REL_PK \n");
        sql.append("AND A.REVISION = B.REVISION \n");
        sql.append("AND A.BUSINESS_UNIT = B.BUSINESS_UNIT \n");

        sql.append("WHERE A.ELEMENT_ID IN (:elementIdList) \n");
        sql.append("	AND A.CM_ENG_CHNG_REQ_REL_PK IN (:cmEngChngReqRelPkList) \n");
        sql.append("	AND A.CMSN = :cmsn \n");
        sql.append("	AND A.BUSINESS_UNIT = :businessUnit \n");
        sql.append("	AND (A.SCREEN_NAME = :screenName) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(CmCustomData.class);
        query.setParameter("cmsn", cmsn);
        query.setParameter("screenName", screenName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("elementIdList", elementIdList);
        query.setParameterList("cmEngChngReqRelPkList", cmEngChngReqRelPkList);
        return query.list();
    }

    // get record from GUiElements using gUiElementsPk
    public GUiElements getGUiElementsByElementPk(long gUiElementsPk, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GUiElementsPk", gUiElementsPk));
        return querySingle(session, GUiElements.class, conditions);
    }

    /**
     * Bug 2532902: Delete CA Custom Data by CASN and CA letter
     * This method deletes all CA custom element data for a specific letter
     * Used when a CA letter is deleted to prevent data orphaning
     *
     * @param casn The CA serial number
     * @param caLetter The CA letter identifier (e.g., "A", "B", "C")
     * @param businessUnit The business unit
     * @return Number of records deleted
     */
    public int deleteCaCustomDataBySnAndLetter(long casn, String caLetter, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        String hql = "DELETE FROM CaCustomData " +
                     "WHERE casn = :casn " +
                     "AND caLetter = :caLetter " +
                     "AND businessUnit = :businessUnit";

        Query query = session.createQuery(hql);
        query.setParameter("casn", casn);
        query.setParameter("caLetter", caLetter);
        query.setParameter("businessUnit", businessUnit);

        int deletedCount = query.executeUpdate();
        return deletedCount;
    }
}
