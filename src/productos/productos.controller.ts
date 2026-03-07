import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

@Controller('productos')
export class ProductosController {

  @Get()
  findAll(){
    return "Obtener todos los productos";
  }

  @Post()
  create(@Body() data:any){
    return {
      mensaje: "Producto creado",
      datos: data
    };
  }

  @Put(':id')
  update(@Param('id') id:string, @Body() data:any){
    return {
      mensaje: "Producto actualizado",
      id: id,
      datos: data
    };
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return {
      mensaje: "Producto eliminado",
      id: id
    };
  }

}