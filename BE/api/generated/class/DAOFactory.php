<?php

/**
 * DAOFactory
 * @author: http://phpdao.com
 * @date: ${date}
 */
class DAOFactory{

   public function __construct(){
        define('DB_HOST', 'localhost');
        define('DB_NAME', 'garden');
        define('DB_USER', 'root');
        define('DB_PASS', '');
    }

	
	/**
	 * @return TemperaturesMySqlExtDAO
	 */
	public function getTemperaturesDAO(){
		return new TemperaturesMySqlExtDAO();
	}


}
?>