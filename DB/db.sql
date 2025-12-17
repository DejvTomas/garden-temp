-- ---
-- Globals
-- ---

-- SET SQL_MODE="NO_AUTO_VALUE_ON_ZERO";
-- SET FOREIGN_KEY_CHECKS=0;

-- ---
-- Table 'temperatures'
-- 
-- ---

DROP TABLE IF EXISTS `temperatures`;
		
CREATE TABLE `temperatures` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `temperature` REAL(50),
  `date` DATETIME,
  PRIMARY KEY (`id`)
);

-- ---
-- Foreign Keys 
-- ---


-- ---
-- Table Properties
-- ---

-- ALTER TABLE `temperatures` ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin;

-- ---
-- Test Data
-- ---

-- INSERT INTO `temperatures` (`id`,`temperature`,`date`) VALUES
-- ('','','');