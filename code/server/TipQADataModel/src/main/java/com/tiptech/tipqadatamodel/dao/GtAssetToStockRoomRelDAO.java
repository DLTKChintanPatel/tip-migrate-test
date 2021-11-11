// LINT_TAG 4B2B4D2459203AB1310407003BB9640255AAC4CB412A912D2906F2C4911FE66A
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtAssetToStockRoomRel;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomDTO;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "GtAssetToStockRoomRelDAO")
@Transactional
public class GtAssetToStockRoomRelDAO extends BaseDAO {

    public void saveUpdateGtAssetToStockRoomRel(GtAssetToStockRoomRel gtAssetToStockRoomRel) {
        saveOrUpdate(gtAssetToStockRoomRel);
    }

    public GtAssetToStockRoomRel getGtAssetToStockRoomRel(String toolNum, String stockRoom, String gType, String location, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtAssetToStockRoomRel> criteria = builder.createQuery(GtAssetToStockRoomRel.class);
        Root<GtAssetToStockRoomRel> root = criteria.from(GtAssetToStockRoomRel.class);
        criteria.select(root).where(
                builder.equal(root.get("toolNum"), toolNum),
                builder.equal(root.get("stockRoom"), stockRoom),
                builder.equal(root.get("gtype"), gType),
                builder.equal(root.get("location"), location),
                builder.in(root.get("businessUnit")).value(buList)
        );
        List<GtAssetToStockRoomRel> gtAssetToStockRoomRels =  session.createQuery(criteria).list();
        if(gtAssetToStockRoomRels == null || gtAssetToStockRoomRels.isEmpty()) {
            return null;
        }
        return gtAssetToStockRoomRels.get(0);
    }

    public List<GtAssetToStockRoomDTO> getGtAssetToStockRoomRelationList(String toolNum, String stockRoom, String gType, List<String> buList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT A.GT_ASSET_TO_STOCK_ROOM_REL_PK, ");
        sql.append("  A.TOOL_NUM, ");
        sql.append("  A.BUSINESS_UNIT, ");
        sql.append("  A.LOCATION, ");
        sql.append("  A.GTYPE, ");
        sql.append("  A.STOCK_ROOM, ");
        sql.append("  B.LOCATION_DESC, ");
        sql.append("  B.PRIMARY_GT_LOCATION_CONTACT, ");
        sql.append("  B.SECONDARY_GT_LOCATION_CONTACT, ");
        sql.append("  B.ALTERNATE_GT_LOCATION_CONTACT, ");
        sql.append("  B.REVISED_BY, ");
        sql.append("  B.DATE_REVISED ");
        sql.append(" FROM GT_ASSET_TO_STOCK_ROOM_REL A JOIN GT_LOCATION B ");
        sql.append(" ON A.LOCATION = B.LOCATION ");
        sql.append(" AND A.BUSINESS_UNIT = B.BUSINESS_UNIT ");
        sql.append(" AND A.GTYPE = B.GTYPE ");
        sql.append(" AND A.STOCK_ROOM = B.STOCK_ROOM ");
        sql.append(" WHERE A.BUSINESS_UNIT in :businessUnitList ");
        sql.append(" AND A.GTYPE = :gType ");
        sql.append(" AND A.STOCK_ROOM = :stockRoom ");
        sql.append(" AND A.TOOL_NUM = :toolNum");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", buList);
        query.setParameter("toolNum", toolNum);
        query.setParameter("stockRoom", stockRoom);
        query.setParameter("toolNum", toolNum);
        query.setParameter("gType", gType);
        List<Object[]> queryList = query.list();
        List<GtAssetToStockRoomDTO> response = new ArrayList<>();
        for(Object[] queryResult : queryList) {
            int index = 0;
            GtAssetToStockRoomDTO gtAssetToStockRoomRel = new GtAssetToStockRoomDTO();
            gtAssetToStockRoomRel.setGtAssetToStockRoomRelPk(((Number) queryResult[index++]).longValue());
            gtAssetToStockRoomRel.setToolNum((String) queryResult[index++]);
            gtAssetToStockRoomRel.setBusinessUnit((String) queryResult[index++]);
            gtAssetToStockRoomRel.setLocation((String) queryResult[index++]);
            gtAssetToStockRoomRel.setGtype((String) queryResult[index++]);
            gtAssetToStockRoomRel.setStockRoom((String) queryResult[index++]);
            gtAssetToStockRoomRel.setLocationDesc((String) queryResult[index++]);
            gtAssetToStockRoomRel.setPrimaryGtLocationContact((String) queryResult[index++]);
            gtAssetToStockRoomRel.setSecondaryGtLocationContact((String) queryResult[index++]);
            gtAssetToStockRoomRel.setAlternateGtLocationContact((String) queryResult[index++]);
            gtAssetToStockRoomRel.setRevisedBy((String) queryResult[index++]);
            gtAssetToStockRoomRel.setDateRevised((Date) queryResult[index]);
            response.add(gtAssetToStockRoomRel);
        }
        return response;
    }
}
