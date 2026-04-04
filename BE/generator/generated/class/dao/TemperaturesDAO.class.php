<?php
/**
 * Intreface DAO
 *
 * @author: http://phpdao.com
 * @date: 2026-04-04 20:03
 */
interface TemperaturesDAO{

	/**
	 * Get Domain object by primry key
	 *
	 * @param String $id primary key
	 * @Return Temperatures 
	 */
	public function load($id);

	/**
	 * Get all records from table
	 */
	public function queryAll();
	
	/**
	 * Get all records from table ordered by field
	 * @Param $orderColumn column name
	 */
	public function queryAllOrderBy($orderColumn);
	
	/**
 	 * Delete record from table
 	 * @param temperature primary key
 	 */
	public function delete($id);
	
	/**
 	 * Insert record to table
 	 *
 	 * @param Temperatures temperature
 	 */
	public function insert($temperature);
	
	/**
 	 * Update record in table
 	 *
 	 * @param Temperatures temperature
 	 */
	public function update($temperature);	

	/**
	 * Delete all rows
	 */
	public function clean();

	public function queryByPlacementId($value, $single);

	public function queryByTemperature($value, $single);

	public function queryByDate($value, $single);


	public function deleteByPlacementId($value);

	public function deleteByTemperature($value);

	public function deleteByDate($value);


}
?>