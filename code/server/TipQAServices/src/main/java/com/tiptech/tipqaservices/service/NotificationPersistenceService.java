package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.notification.NotificationDTO;
import com.tiptech.tipqaservices.dto.notification.NotificationStatus;
import com.tiptech.tipqaservices.dto.notification.NotificationType;
import com.tiptech.tipqaservices.dto.notification.NotificationPriority;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Service;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationPersistenceService {
    
    private static final Logger logger = LoggerFactory.getLogger(NotificationPersistenceService.class);
    
    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    public void saveNotification(NotificationDTO notification) {
        try {
            String sql = """
                INSERT INTO tip_notifications (
                    notification_id, notification_type, priority, title, message, 
                    target_user_id, record_id, record_type, created_timestamp, 
                    requires_acknowledgment, status
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """;
                
            jdbcTemplate.update(sql,
                notification.getId(),
                notification.getType().name(),
                notification.getPriority().name(),
                notification.getTitle(),
                notification.getMessage(),
                notification.getTargetUserId(),
                notification.getRecordId(),
                notification.getRecordType(),
                Timestamp.valueOf(notification.getTimestamp()),
                notification.isRequiresAcknowledgment(),
                NotificationStatus.PENDING.name()
            );
            
            logger.debug("Saved notification {} to database", notification.getId());
        } catch (DataAccessException e) {
            logger.error("Error saving notification to database", e);
            throw e;
        }
    }
    
    public void acknowledgeNotification(String notificationId, String userId) {
        try {
            String sql = """
                UPDATE tip_notifications 
                SET status = ?, acknowledged_timestamp = ?, acknowledged_by = ?
                WHERE notification_id = ? AND target_user_id = ?
                """;
                
            int rowsUpdated = jdbcTemplate.update(sql,
                NotificationStatus.ACKNOWLEDGED.name(),
                Timestamp.valueOf(LocalDateTime.now()),
                userId,
                notificationId,
                userId
            );
            
            if (rowsUpdated == 0) {
                logger.warn("No notification found with ID {} for user {}", notificationId, userId);
            } else {
                logger.debug("Acknowledged notification {} for user {}", notificationId, userId);
            }
        } catch (DataAccessException e) {
            logger.error("Error acknowledging notification", e);
            throw e;
        }
    }
    
    public List<NotificationDTO> getPendingNotifications(String userId) {
        try {
            String sql = """
                SELECT notification_id, notification_type, priority, title, message,
                       target_user_id, record_id, record_type, created_timestamp,
                       requires_acknowledgment, status, acknowledged_timestamp, acknowledged_by
                FROM tip_notifications 
                WHERE target_user_id = ? AND status = ? 
                ORDER BY priority DESC, created_timestamp DESC
                """;
                
            return jdbcTemplate.query(sql, new NotificationRowMapper(), userId, NotificationStatus.PENDING.name());
        } catch (DataAccessException e) {
            logger.error("Error retrieving pending notifications for user {}", userId, e);
            throw e;
        }
    }
    
    public List<NotificationDTO> getNotificationHistory(String userId, int limit) {
        try {
            String sql = """
                SELECT notification_id, notification_type, priority, title, message,
                       target_user_id, record_id, record_type, created_timestamp,
                       requires_acknowledgment, status, acknowledged_timestamp, acknowledged_by
                FROM tip_notifications 
                WHERE target_user_id = ? 
                ORDER BY created_timestamp DESC 
                LIMIT ?
                """;
                
            return jdbcTemplate.query(sql, new NotificationRowMapper(), userId, limit);
        } catch (DataAccessException e) {
            logger.error("Error retrieving notification history for user {}", userId, e);
            throw e;
        }
    }
    
    public void cleanupOldNotifications(int daysToKeep) {
        try {
            String sql = """
                DELETE FROM tip_notifications 
                WHERE created_timestamp < ? AND status = ?
                """;
                
            LocalDateTime cutoffDate = LocalDateTime.now().minusDays(daysToKeep);
            int deletedRows = jdbcTemplate.update(sql, 
                Timestamp.valueOf(cutoffDate), 
                NotificationStatus.ACKNOWLEDGED.name()
            );
            
            logger.info("Cleaned up {} old acknowledged notifications", deletedRows);
        } catch (DataAccessException e) {
            logger.error("Error cleaning up old notifications", e);
            throw e;
        }
    }
    
    private static class NotificationRowMapper implements RowMapper<NotificationDTO> {
        @Override
        public NotificationDTO mapRow(ResultSet rs, int rowNum) throws SQLException {
            return NotificationDTO.builder()
                .id(rs.getString("notification_id"))
                .type(NotificationType.valueOf(rs.getString("notification_type")))
                .priority(NotificationPriority.valueOf(rs.getString("priority")))
                .title(rs.getString("title"))
                .message(rs.getString("message"))
                .targetUserId(rs.getString("target_user_id"))
                .recordId(rs.getString("record_id"))
                .recordType(rs.getString("record_type"))
                .timestamp(rs.getTimestamp("created_timestamp").toLocalDateTime())
                .requiresAcknowledgment(rs.getBoolean("requires_acknowledgment"))
                .status(NotificationStatus.valueOf(rs.getString("status")))
                .acknowledgedTimestamp(rs.getTimestamp("acknowledged_timestamp") != null ? 
                    rs.getTimestamp("acknowledged_timestamp").toLocalDateTime() : null)
                .acknowledgedBy(rs.getString("acknowledged_by"))
                .build();
        }
    }
}