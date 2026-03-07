import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

@Controller('clientes')
export class ClientesController {

  @Get()
  findAll(){
    return "Obtener todos los clientes";
  }

  @Post()
  create(@Body() data:any){
    return {
      mensaje: "Cliente creado",
      datos: data
    };
  }

  @Put(':id')
  update(@Param('id') id:string, @Body() data:any){
    return {
      mensaje: "Cliente actualizado",
      id: id,
      datos: data
    };
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return {
      mensaje: "Cliente eliminado",
      id: id
    };
  }

}