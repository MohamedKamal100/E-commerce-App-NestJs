import type { HUserDocument } from 'src/DB';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseFilePipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandQueryDto, CreateBrandDto, IdDto, updateBrandDto } from './brand.dto';
import { Roles, Token, TokenType, USER_ROLE, UserDecorator } from 'src/common';
import { AuthenticationGuard } from 'src/common/guards';
import { AuthorizationGuard } from 'src/common/guards/authorization.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { FILE_TYPES } from 'src/common/fileType';
import { multerCloud } from 'src/common/utils/multer';
import { Types } from 'mongoose';

@Controller('brands')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Token(TokenType.access)
  @UseGuards(AuthenticationGuard, AuthorizationGuard)
  @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
  @UseInterceptors(
    FileInterceptor(
      'attachment',
      multerCloud({
        fileTypes: Object.values(FILE_TYPES.IMAGES),
      }),
    ),
  )
  @Post('/create')
  async createBrand(
    @Body() BrandDto: CreateBrandDto,
    @UserDecorator() user: HUserDocument,
    @UploadedFile(ParseFilePipe) file: Express.Multer.File,
  ) {
    const brand = await this.brandService.createBrand(BrandDto, user, file);
    return { message: 'Brand created successfully', brand };
  }




  @Token(TokenType.access)
  @UseGuards(AuthenticationGuard, AuthorizationGuard)
  @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
  @Patch('/update/:id')
  async updateBrand(
    @Param() params: IdDto,
    @Body() updateBrandDto: updateBrandDto,
    @UserDecorator() user: HUserDocument,
  ) {
    const brand = await this.brandService.updateBrand( params.id , updateBrandDto, user);
    return { message: 'Brand updated successfully', brand };
  }


  @Token(TokenType.access)
  @UseGuards(AuthenticationGuard, AuthorizationGuard)
  @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
   @UseInterceptors(
    FileInterceptor(
      'attachment',
      multerCloud({
        fileTypes: Object.values(FILE_TYPES.IMAGES),
      }),
    ),
  )
  @Patch('/updateImage/:id')
  async updateBrandImage(
    @Param() params: IdDto,
    @UserDecorator() user: HUserDocument,
     @UploadedFile(ParseFilePipe) file: Express.Multer.File,
  ) {
    const brandImage = await this.brandService.updateBrandImage( params.id ,user, file);
    return { message: 'Brand updated successfully', brandImage };
  }






  

  @Token(TokenType.access)
  @UseGuards(AuthenticationGuard, AuthorizationGuard)
  @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
  @Patch('/freeze/:id')
  async freezeBrand(
    @Param() params: IdDto,
    @UserDecorator() user: HUserDocument,

  ) {
    const updatedBrand = await this.brandService.freezeBrand( params.id ,user);
    return { message: 'Brand freezed successfully', updatedBrand };
  }



  
  @Token(TokenType.access)
   @UseGuards(AuthenticationGuard, AuthorizationGuard)
   @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
   @Patch('/unFreeze/:id')
   async restoreBrand(
     @Param() params: IdDto,
     @UserDecorator() user: HUserDocument,
 
   ) {
     const updatedBrand = await this.brandService.restoreBrand( params.id ,user);
     return { message: 'Brand unFreezed successfully', updatedBrand };
   }

  
  @Token(TokenType.access)
   @UseGuards(AuthenticationGuard, AuthorizationGuard)
   @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
   @Delete('/delete/:id')
   async DeleteBrand(
     @Param() params: IdDto,
     @UserDecorator() user: HUserDocument,
 
   ) {
     const updatedBrand = await this.brandService.deleteBrand( params.id ,user);
     return { message: 'Brand deleted successfully', updatedBrand };
   }


   
  
  @Token(TokenType.access)
   @UseGuards(AuthenticationGuard, AuthorizationGuard)
   @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
   @Get('/get/:id')
   async getOneBrand(
     @Param() params: IdDto,
 
   ) {
     const updatedBrand = await this.brandService.getBrandById(params.id);
     return { message: ' success to get brand  ', updatedBrand };
   }



    @Token(TokenType.access)
   @UseGuards(AuthenticationGuard, AuthorizationGuard)
   @Roles(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN, USER_ROLE.USER)
   @Get('/getall')
   async getAllBrand(

    @Query() query: BrandQueryDto,
   ) {

     const updatedBrand = await this.brandService.getAllBrands(query);
     return { message: ' success to get brand successfully', updatedBrand };
   }

}
