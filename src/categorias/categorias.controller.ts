import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

@Controller('categorias')
export class CategoriasController {

  @Get()
  findAll(){
    return "Obtener todas las categorias";
  }

  @Post()
  create(@Body() data:any){
    return {
      mensaje: "Categoria creada",
      datos: data
    };
  }

  @Put(':id')
  update(@Param('id') id:string, @Body() data:any){
    return {
      mensaje: "Categoria actualizada",
      id: id,
      datos: data
    };
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return {
      mensaje: "Categoria eliminada",
      id: id
    };
  }

}